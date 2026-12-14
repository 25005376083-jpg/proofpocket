"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { createClient } from "../../lib/supabase";

type Product = {
  id: string;
  product_name: string;
  category: string;
  subcategory: string | null;
  purchase_date: string;
  price: number | null;
  currency: string | null;
  currency_other: string | null;
  warranty_years: number | null;
  warranty_months: number;
  warranty_days: number | null;
  warranty_expiry: string;
  store_name: string | null;
  store_location: string | null;
  store_address: string | null;
  receipt_notes: string | null;
  receipt_path: string | null;
};

type ProductForm = {
  product_name: string;
  category: string;
  purchase_date: string;
  price: string;
  warranty_months: string;
  store_name: string;
};

const PRODUCTS_PER_PAGE = 6;

function getLocalDateString(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function getWarrantyStatus(expiryDate: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(`${expiryDate}T00:00:00`);

  const daysLeft = Math.ceil(
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysLeft < 0) {
    return {
      label: "Expired",
      color:
        "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300",
    };
  }

  if (daysLeft <= 30) {
    return {
      label: "Expiring Soon",
      color:
        "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    };
  }

  return {
    label: "Active",
    color:
      "bg-[#E5EFE4] text-[#496B50] dark:bg-[#35483A] dark:text-[#B8D5BA]",
  };
}

function calculateWarrantyExpiry(purchaseDate: string, months: number) {
  const [year, month, day] = purchaseDate.split("-").map(Number);

  const targetMonth = month - 1 + months;
  const targetYear = year + Math.floor(targetMonth / 12);
  const finalMonth = targetMonth % 12;

  const lastDay = new Date(targetYear, finalMonth + 1, 0).getDate();
  const finalDay = Math.min(day, lastDay);

  const date = new Date(targetYear, finalMonth, finalDay);

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

function getCategoryIcon(category: string) {
  const icons: Record<string, string> = {
    Electronics: "💻",
    Mobile: "📱",
    Appliances: "🏠",
    Furniture: "🪑",
    Fitness: "🏋️",
    Other: "📦",
  };

  return icons[category] || "📦";
}

function formatPrice(product: Product) {
  if (product.price === null) return "Not provided";

  const currency = product.currency || "PKR";

  const symbols: Record<string, string> = {
    PKR: "Rs.",
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
    AED: "د.إ",
    SAR: "﷼",
    CAD: "C$",
    AUD: "A$",
  };

  const amount = product.price.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  if (currency === "Other") {
    return `${product.currency_other || "Other"} ${amount}`;
  }

  return `${symbols[currency] || currency} ${amount}`;
}

function formatDate(date: string) {
  if (!date) return "Not provided";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

const inputClass =
  "mt-2 w-full rounded-xl border border-[#D5DED4] bg-white px-4 py-3 text-[#26352D] outline-none transition focus:border-[#789681] focus:ring-2 focus:ring-[#E5EDE4] dark:border-[#506052] dark:bg-[#202C24] dark:text-[#E8EEE8] dark:placeholder:text-[#A0ADA1] dark:focus:border-[#91AE96] dark:focus:ring-[#435348]";

const labelClass =
  "text-sm font-semibold text-[#34463A] dark:text-[#DCE6DC]";

const cardClass =
  "rounded-3xl border border-[#E2E8DE] bg-white shadow-sm dark:border-[#435348] dark:bg-[#2D3931]";

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#E8EDE5] py-3 last:border-0 dark:border-[#435348] sm:flex-row sm:items-start sm:justify-between sm:gap-5">
      <span className="shrink-0 text-sm text-[#68766B] dark:text-[#B5C1B6]">
        {label}
      </span>

      <span className="break-words text-sm font-semibold text-[#34463A] dark:text-[#E8EEE8] sm:max-w-[65%] sm:text-right">
        {value || "Not provided"}
      </span>
    </div>
  );
}

function IconButton({
  title,
  onClick,
  disabled = false,
  children,
}: {
  title: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D5DED4] bg-[#F3F6F0] text-[#496B50] transition hover:bg-[#E2EBDD] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#506052] dark:bg-[#35443A] dark:text-[#C5DFC6] dark:hover:bg-[#435348]"
    >
      {children}
    </button>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [totalCount, setTotalCount] = useState(0);
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [detailsProduct, setDetailsProduct] = useState<Product | null>(null);

  const [form, setForm] = useState<ProductForm>({
    product_name: "",
    category: "",
    purchase_date: "",
    price: "",
    warranty_months: "",
    store_name: "",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [editReceiptFile, setEditReceiptFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [receiptLoadingId, setReceiptLoadingId] = useState<string | null>(
    null
  );

  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Backend category list
  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("category");

      if (!cancelled && !error && data) {
        const uniqueCategories = Array.from(
          new Set(
            data
              .map((item) => item.category)
              .filter(
                (category): category is string => Boolean(category)
              )
          )
        );

        setCategoryOptions(uniqueCategories);
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  // Fetch only matching products from Supabase
  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      const supabase = createClient();

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const todayString = getLocalDateString(today);

      const future = new Date(today);
      future.setDate(future.getDate() + 30);

      const futureString = getLocalDateString(future);

      let query = supabase
        .from("products")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false });

      // Search product name directly in database
      if (debouncedSearch) {
        query = query.ilike(
          "product_name",
          `%${debouncedSearch.replace(/[%_]/g, "\\$&")}%`
        );
      }

      // Category filter in database
      if (categoryFilter !== "All") {
        query = query.eq("category", categoryFilter);
      }

      // Warranty filter in database
      if (statusFilter === "Expired") {
        query = query.lt("warranty_expiry", todayString);
      } else if (statusFilter === "Expiring Soon") {
        query = query
          .gte("warranty_expiry", todayString)
          .lte("warranty_expiry", futureString);
      } else if (statusFilter === "Active") {
        query = query.gt("warranty_expiry", futureString);
      }

      const from = (currentPage - 1) * PRODUCTS_PER_PAGE;
      const to = from + PRODUCTS_PER_PAGE - 1;

      const { data, count, error } = await query.range(from, to);

      if (cancelled) return;

      if (error) {
        setError(error.message);
        setProducts([]);
        setTotalCount(0);
      } else {
        setProducts((data ?? []) as Product[]);
        setTotalCount(count ?? 0);
      }

      setLoading(false);
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [
    debouncedSearch,
    categoryFilter,
    statusFilter,
    currentPage,
    refreshKey,
  ]);

  const categories = ["All", ...categoryOptions];

  const totalPages = Math.max(
    1,
    Math.ceil(totalCount / PRODUCTS_PER_PAGE)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = products;

  function clearFilters() {
    setSearchQuery("");
    setDebouncedSearch("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  }

  function startEditing(product: Product) {
    setEditingProduct(product);

    setForm({
      product_name: product.product_name,
      category: product.category,
      purchase_date: product.purchase_date,
      price: product.price === null ? "" : String(product.price),
      warranty_months: String(product.warranty_months),
      store_name: product.store_name ?? "",
    });

    setEditReceiptFile(null);
    setActionError("");
    setSuccessMessage("");
  }

  function cancelEditing() {
    setEditingProduct(null);
    setEditReceiptFile(null);
    setActionError("");
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingProduct) return;

    const months = Number(form.warranty_months);
    const priceValue = form.price === "" ? null : Number(form.price);

    if (
      !form.product_name.trim() ||
      !form.category.trim() ||
      !form.purchase_date ||
      !Number.isInteger(months) ||
      months < 1
    ) {
      setActionError("Please enter valid product information.");
      return;
    }

    const purchase = new Date(`${form.purchase_date}T12:00:00`);

    if (Number.isNaN(purchase.getTime())) {
      setActionError("Please enter a valid purchase date.");
      return;
    }

    if (
      priceValue !== null &&
      (!Number.isFinite(priceValue) || priceValue < 0)
    ) {
      setActionError("Please enter a valid price.");
      return;
    }

    if (editReceiptFile) {
      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
      ];

      if (!allowedTypes.includes(editReceiptFile.type)) {
        setActionError("Only PDF, JPG, JPEG and PNG files are allowed.");
        return;
      }

      if (editReceiptFile.size > 10 * 1024 * 1024) {
        setActionError("Receipt file must be smaller than 10MB.");
        return;
      }
    }

    setSaving(true);
    setActionError("");
    setSuccessMessage("");

    const supabase = createClient();

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData.user) {
      setActionError("Your session has expired. Please log in again.");
      setSaving(false);
      return;
    }

    const warrantyExpiry = calculateWarrantyExpiry(
      form.purchase_date,
      months
    );

    let newReceiptPath: string | null = editingProduct.receipt_path;

    if (editReceiptFile) {
      const safeFileName = editReceiptFile.name.replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );

      const filePath = `${userData.user.id}/${crypto.randomUUID()}-${safeFileName}`;

      const { error: uploadError } = await supabase.storage
        .from("Receipts")
        .upload(filePath, editReceiptFile, {
          contentType: editReceiptFile.type,
          upsert: false,
        });

      if (uploadError) {
        setActionError(uploadError.message);
        setSaving(false);
        return;
      }

      newReceiptPath = filePath;
    }

    const { error } = await supabase
      .from("products")
      .update({
        product_name: form.product_name.trim(),
        category: form.category.trim(),
        purchase_date: form.purchase_date,
        price: priceValue,
        warranty_months: months,
        warranty_expiry: warrantyExpiry,
        store_name: form.store_name.trim() || null,
        receipt_path: newReceiptPath,
      })
      .eq("id", editingProduct.id);

    if (error) {
      if (
        editReceiptFile &&
        newReceiptPath &&
        newReceiptPath !== editingProduct.receipt_path
      ) {
        await supabase.storage.from("Receipts").remove([newReceiptPath]);
      }

      setActionError(error.message);
      setSaving(false);
      return;
    }

    let message = "Product updated successfully!";

    if (
      editReceiptFile &&
      editingProduct.receipt_path &&
      editingProduct.receipt_path !== newReceiptPath
    ) {
      const { error: removeError } = await supabase.storage
        .from("Receipts")
        .remove([editingProduct.receipt_path]);

      if (removeError) {
        message =
          "Product updated, but the old receipt could not be removed.";
      }
    }

    setEditingProduct(null);
    setEditReceiptFile(null);
    setSuccessMessage(message);
    setRefreshKey((key) => key + 1);
    setSaving(false);
  }

  async function handleViewReceipt(product: Product) {
    if (!product.receipt_path) return;

    setReceiptLoadingId(product.id);
    setActionError("");
    setSuccessMessage("");

    const receiptWindow = window.open("about:blank", "_blank");

    if (!receiptWindow) {
      setActionError(
        "Your browser blocked the new tab. Please allow pop-ups and try again."
      );
      setReceiptLoadingId(null);
      return;
    }

    const supabase = createClient();

    const { data, error } = await supabase.storage
      .from("Receipts")
      .createSignedUrl(product.receipt_path, 60);

    if (error || !data?.signedUrl) {
      receiptWindow.close();
      setActionError(error?.message || "Could not open the receipt.");
      setReceiptLoadingId(null);
      return;
    }

    receiptWindow.location.href = data.signedUrl;
    setReceiptLoadingId(null);
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.product_name}"?`
    );

    if (!confirmed) return;

    setDeletingId(product.id);
    setActionError("");
    setSuccessMessage("");

    const supabase = createClient();

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", product.id);

    if (error) {
      setActionError(error.message);
      setDeletingId(null);
      return;
    }

    if (editingProduct?.id === product.id) {
      setEditingProduct(null);
      setEditReceiptFile(null);
    }

    if (detailsProduct?.id === product.id) {
      setDetailsProduct(null);
    }

    let message = "Product deleted successfully!";

    if (product.receipt_path) {
      const { error: receiptError } = await supabase.storage
        .from("Receipts")
        .remove([product.receipt_path]);

      if (receiptError) {
        message =
          "Product deleted, but its receipt could not be removed from storage.";
      } else {
        message = "Product and receipt deleted successfully!";
      }
    }

    setSuccessMessage(message);

    if (products.length === 1 && currentPage > 1) {
      setCurrentPage((page) => page - 1);
    } else {
      setRefreshKey((key) => key + 1);
    }

    setDeletingId(null);
  }

  return (
    <main className="min-w-0 px-1 py-3 sm:px-2 sm:py-5">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div
          className={`${cardClass} flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8`}
        >
          <div>
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-[#607D68] transition hover:text-[#496B50] hover:underline dark:text-[#A8C5AC] dark:hover:text-white"
            >
              ← Back to Dashboard
            </Link>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#789681] dark:text-[#A8C5AC]">
              Your Collection
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#26352D] dark:text-[#E8EEE8] sm:text-4xl">
              My Products
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#68766B] dark:text-[#B5C1B6]">
              Manage your products, warranties and receipts in one place.
            </p>
          </div>

          <Link
            href="/dashboard/add-product"
            className="rounded-xl bg-[#607D68] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#607D68]/20 transition hover:-translate-y-1 hover:bg-[#506D58] dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
          >
            + Add Product
          </Link>
        </div>

        {/* Messages */}
        {successMessage && (
          <p className="mt-6 rounded-xl border border-[#C9DDC8] bg-[#F0F6ED] p-4 text-sm text-[#496B50] dark:border-[#506D55] dark:bg-[#35483A] dark:text-[#C5DFC6]">
            {successMessage}
          </p>
        )}

        {actionError && (
          <p className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
            {actionError}
          </p>
        )}

        {/* Search and Filters */}
        <div className={`${cardClass} mt-6 p-5 sm:p-6`}>
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#26352D] dark:text-[#E8EEE8]">
              Find Your Products
            </h2>
            <p className="mt-1 text-sm text-[#68766B] dark:text-[#B5C1B6]">
              Search and filter products directly from your database.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className={labelClass}>Search Products</label>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search product name..."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className={`${inputClass} dark:[color-scheme:dark]`}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Warranty Status</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className={`${inputClass} dark:[color-scheme:dark]`}
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Expiring Soon">Expiring Soon</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8DE] pt-4 dark:border-[#435348]">
            <p className="text-sm text-[#68766B] dark:text-[#B5C1B6]">
              {loading ? (
                "Searching database..."
              ) : (
                <>
                  Showing{" "}
                  <strong className="text-[#26352D] dark:text-[#E8EEE8]">
                    {totalCount === 0
                      ? 0
                      : (safeCurrentPage - 1) * PRODUCTS_PER_PAGE + 1}
                    {"–"}
                    {Math.min(
                      safeCurrentPage * PRODUCTS_PER_PAGE,
                      totalCount
                    )}
                  </strong>{" "}
                  of {totalCount} matching products
                </>
              )}
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-bold text-[#607D68] hover:underline dark:text-[#A8C5AC]"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className={`${cardClass} mt-8 p-12 text-center`}>
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DCE7D8] border-t-[#607D68] dark:border-[#435348] dark:border-t-[#A8C5AC]" />
            <p className="mt-4 text-sm font-medium text-[#68766B] dark:text-[#B5C1B6]">
              Fetching matching products from database...
            </p>
          </div>
        )}

        {/* No matching products */}
        {!loading && !error && totalCount === 0 && (
          <div className={`${cardClass} mt-8 p-10 text-center`}>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E9EFE6] text-4xl dark:bg-[#35443A]">
              🔎
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#26352D] dark:text-[#E8EEE8]">
              No Matching Products
            </h2>

            <p className="mt-3 text-sm text-[#68766B] dark:text-[#B5C1B6]">
              No products match your search or selected filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-[#607D68] px-6 py-3 font-bold text-white hover:bg-[#506D58] dark:bg-[#91AE96] dark:text-[#202923]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Edit Product Form */}
        {!loading && !error && totalCount > 0 && editingProduct && (
          <form
            onSubmit={handleUpdate}
            className={`${cardClass} mt-6 p-6 sm:p-8`}
          >
            <div className="mb-6 border-b border-[#E2E8DE] pb-5 dark:border-[#435348]">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#789681] dark:text-[#A8C5AC]">
                Product Management
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
                Edit Product
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Product Name
                <input
                  type="text"
                  required
                  value={form.product_name}
                  onChange={(e) =>
                    setForm({ ...form, product_name: e.target.value })
                  }
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Category
                <input
                  type="text"
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Purchase Date
                <input
                  type="date"
                  required
                  value={form.purchase_date}
                  onChange={(e) =>
                    setForm({ ...form, purchase_date: e.target.value })
                  }
                  className={`${inputClass} dark:[color-scheme:dark]`}
                />
              </label>

              <label className={labelClass}>
                Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  placeholder="Enter price"
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Warranty (Months)
                <input
                  type="number"
                  min="1"
                  required
                  value={form.warranty_months}
                  onChange={(e) =>
                    setForm({ ...form, warranty_months: e.target.value })
                  }
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                Store Name
                <input
                  type="text"
                  value={form.store_name}
                  onChange={(e) =>
                    setForm({ ...form, store_name: e.target.value })
                  }
                  placeholder="Enter store name"
                  className={inputClass}
                />
              </label>
            </div>

            <div className="mt-6">
              <label className={labelClass}>
                Replace Receipt (Optional)
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(e) =>
                    setEditReceiptFile(e.target.files?.[0] ?? null)
                  }
                  className={`${inputClass} file:mr-4 file:rounded-lg file:border-0 file:bg-[#E9EFE6] file:px-3 file:py-2 file:font-semibold file:text-[#496B50] dark:file:bg-[#435348] dark:file:text-[#C5DFC6]`}
                />
              </label>

              <p className="mt-2 text-xs text-[#68766B] dark:text-[#B5C1B6]">
                PDF, JPG, JPEG or PNG. Maximum size: 10MB.
              </p>

              {editReceiptFile && (
                <p className="mt-2 text-sm text-[#496B50] dark:text-[#B8D5BA]">
                  Selected: {editReceiptFile.name}
                </p>
              )}

              {editingProduct.receipt_path && !editReceiptFile && (
                <p className="mt-2 text-sm text-[#68766B] dark:text-[#B5C1B6]">
                  Current receipt is saved. Select a new file only if you want
                  to replace it.
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#607D68] px-6 py-3 font-bold text-white transition hover:bg-[#506D58] disabled:opacity-60 dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={cancelEditing}
                disabled={saving}
                className="rounded-xl border border-[#D5DED4] bg-white px-6 py-3 font-semibold text-[#607D68] transition hover:bg-[#F0F5ED] disabled:opacity-60 dark:border-[#506052] dark:bg-[#35443A] dark:text-[#C5D5C5] dark:hover:bg-[#435348]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Product Cards */}
        {!loading && !error && totalCount > 0 && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedProducts.map((product) => {
                const status = getWarrantyStatus(product.warranty_expiry);

                return (
                  <div
                    key={product.id}
                    className={`${cardClass} group p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9EFE6] text-xl dark:bg-[#35443A]">
                        {getCategoryIcon(product.category)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h2 className="break-words text-base font-bold text-[#26352D] dark:text-[#E8EEE8]">
                          {product.product_name}
                        </h2>

                        <p className="mt-1 text-xs text-[#68766B] dark:text-[#B5C1B6]">
                          {product.category}
                          {product.subcategory
                            ? ` · ${product.subcategory}`
                            : ""}
                        </p>
                      </div>

                      <div className="flex gap-1.5">
                        <IconButton
                          title="View product details"
                          onClick={() => setDetailsProduct(product)}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 11v5M12 7h.01" />
                          </svg>
                        </IconButton>

                        <IconButton
                          title={
                            product.receipt_path
                              ? "View purchase receipt"
                              : "No receipt uploaded"
                          }
                          disabled={
                            !product.receipt_path ||
                            receiptLoadingId === product.id
                          }
                          onClick={() => handleViewReceipt(product)}
                        >
                          {receiptLoadingId === product.id ? (
                            <span className="text-xs">…</span>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M6 3h9l4 4v14H6z" />
                              <path d="M14 3v5h5M9 13h6M9 17h6" />
                            </svg>
                          )}
                        </IconButton>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5 border-t border-[#E2E8DE] pt-4 text-sm dark:border-[#435348]">
                      <div className="flex justify-between gap-3">
                        <span className="text-xs text-[#68766B] dark:text-[#B5C1B6]">
                          Purchased
                        </span>
                        <span className="text-right text-xs font-semibold text-[#34463A] dark:text-[#E8EEE8]">
                          {formatDate(product.purchase_date)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-xs text-[#68766B] dark:text-[#B5C1B6]">
                          Warranty
                        </span>
                        <span className="text-right text-xs font-semibold text-[#34463A] dark:text-[#E8EEE8]">
                          {product.warranty_months} months
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-xs text-[#68766B] dark:text-[#B5C1B6]">
                          Expires
                        </span>
                        <span className="text-right text-xs font-semibold text-[#34463A] dark:text-[#E8EEE8]">
                          {formatDate(product.warranty_expiry)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-xs text-[#68766B] dark:text-[#B5C1B6]">
                          Price
                        </span>
                        <span className="text-right text-xs font-bold text-[#496B50] dark:text-[#B8D5BA]">
                          {formatPrice(product)}
                        </span>
                      </div>

                      {product.store_name && (
                        <div className="flex justify-between gap-3">
                          <span className="text-xs text-[#68766B] dark:text-[#B5C1B6]">
                            Store
                          </span>
                          <span className="max-w-[60%] break-words text-right text-xs font-semibold text-[#34463A] dark:text-[#E8EEE8]">
                            {product.store_name}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2 border-t border-[#E2E8DE] pt-4 dark:border-[#435348]">
                      <button
                        type="button"
                        onClick={() => startEditing(product)}
                        className="flex-1 rounded-xl bg-[#E9EFE6] px-3 py-2.5 text-sm font-bold text-[#496B50] transition hover:bg-[#DCE8D9] dark:bg-[#435348] dark:text-[#C5DFC6] dark:hover:bg-[#506052]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        disabled={deletingId === product.id}
                        className="flex-1 rounded-xl bg-red-100 px-3 py-2.5 text-sm font-bold text-red-700 transition hover:bg-red-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-red-950/60 dark:text-red-300 dark:hover:bg-red-900"
                      >
                        {deletingId === product.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Backend Pagination */}
            {totalPages > 1 && (
              <div
                className={`${cardClass} mt-6 flex flex-wrap items-center justify-between gap-4 p-4`}
              >
                <p className="text-sm text-[#68766B] dark:text-[#B5C1B6]">
                  Page{" "}
                  <strong className="text-[#26352D] dark:text-[#E8EEE8]">
                    {safeCurrentPage}
                  </strong>{" "}
                  of {totalPages}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={safeCurrentPage === 1 || loading}
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    className="rounded-lg border border-[#D5DED4] px-3 py-2 text-sm font-semibold text-[#496B50] disabled:opacity-40 dark:border-[#506052] dark:text-[#C5DFC6]"
                  >
                    ← Previous
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      disabled={loading}
                      onClick={() => setCurrentPage(page)}
                      className={`h-9 min-w-9 rounded-lg px-3 text-sm font-bold ${
                        page === safeCurrentPage
                          ? "bg-[#607D68] text-white dark:bg-[#91AE96] dark:text-[#202923]"
                          : "border border-[#D5DED4] text-[#496B50] hover:bg-[#F0F5ED] dark:border-[#506052] dark:text-[#C5DFC6] dark:hover:bg-[#35443A]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safeCurrentPage === totalPages || loading}
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    className="rounded-lg border border-[#D5DED4] px-3 py-2 text-sm font-semibold text-[#496B50] disabled:opacity-40 dark:border-[#506052] dark:text-[#C5DFC6]"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Product Details Modal */}
        {detailsProduct && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setDetailsProduct(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Product details"
              className={`${cardClass} max-h-[90vh] w-full max-w-xl overflow-y-auto p-5 sm:p-7`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E8DE] pb-4 dark:border-[#435348]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9EFE6] text-2xl dark:bg-[#35443A]">
                    {getCategoryIcon(detailsProduct.category)}
                  </div>

                  <div>
                    <h2 className="break-words text-xl font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
                      {detailsProduct.product_name}
                    </h2>

                    <p className="mt-1 text-sm text-[#68766B] dark:text-[#B5C1B6]">
                      Complete Product Details
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Close details"
                  onClick={() => setDetailsProduct(null)}
                  className="rounded-lg px-3 py-2 text-xl text-[#68766B] hover:bg-[#E9EFE6] dark:text-[#B5C1B6] dark:hover:bg-[#35443A]"
                >
                  ×
                </button>
              </div>

              <div className="mt-3">
                <DetailRow
                  label="Product Name"
                  value={detailsProduct.product_name}
                />
                <DetailRow label="Category" value={detailsProduct.category} />
                <DetailRow
                  label="Subcategory"
                  value={detailsProduct.subcategory}
                />
                <DetailRow
                  label="Purchase Date"
                  value={formatDate(detailsProduct.purchase_date)}
                />
                <DetailRow
                  label="Purchase Price"
                  value={formatPrice(detailsProduct)}
                />
                <DetailRow
                  label="Currency"
                  value={
                    detailsProduct.currency === "Other"
                      ? detailsProduct.currency_other || "Other"
                      : detailsProduct.currency || "PKR"
                  }
                />
                <DetailRow
                  label="Warranty Years"
                  value={
                    detailsProduct.warranty_years === null
                      ? "Not provided"
                      : `${detailsProduct.warranty_years} years`
                  }
                />
                <DetailRow
                  label="Warranty Total Months"
                  value={`${detailsProduct.warranty_months} months`}
                />
                <DetailRow
                  label="Additional Warranty Days"
                  value={
                    detailsProduct.warranty_days === null
                      ? "Not provided"
                      : `${detailsProduct.warranty_days} days`
                  }
                />
                <DetailRow
                  label="Warranty Expiry"
                  value={formatDate(detailsProduct.warranty_expiry)}
                />
                <DetailRow
                  label="Warranty Status"
                  value={
                    getWarrantyStatus(detailsProduct.warranty_expiry).label
                  }
                />
                <DetailRow
                  label="Store Name"
                  value={detailsProduct.store_name}
                />
                <DetailRow
                  label="Store Location"
                  value={detailsProduct.store_location}
                />
                <DetailRow
                  label="Complete Store Address"
                  value={detailsProduct.store_address}
                />
                <DetailRow
                  label="Receipt Notes"
                  value={detailsProduct.receipt_notes}
                />
                <DetailRow
                  label="Receipt"
                  value={
                    detailsProduct.receipt_path
                      ? "Receipt uploaded"
                      : "No receipt uploaded"
                  }
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const product = detailsProduct;
                    setDetailsProduct(null);
                    startEditing(product);
                  }}
                  className="flex-1 rounded-xl bg-[#607D68] px-4 py-3 font-bold text-white hover:bg-[#506D58] dark:bg-[#91AE96] dark:text-[#202923]"
                >
                  Edit Product
                </button>

                <button
                  type="button"
                  onClick={() => setDetailsProduct(null)}
                  className="rounded-xl border border-[#D5DED4] px-5 py-3 font-semibold text-[#496B50] dark:border-[#506052] dark:text-[#C5DFC6]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}