
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../lib/supabase";

const subcategories: Record<string, string[]> = {
  Electronics: ["Laptop", "Television", "Camera", "Headphones", "Other"],
  Mobile: ["Smartphone", "Tablet", "Smartwatch", "Accessories", "Other"],
  Appliances: ["Refrigerator", "Air Conditioner", "Washing Machine", "Iron", "Other"],
  Furniture: ["Chair", "Table", "Bed", "Sofa", "Cupboard", "Other"],
  Fitness: ["Treadmill", "Exercise Bike", "Gym Equipment", "Other"],
  Other: ["Clothing", "Bags", "Accessories", "Other"],
};

const labelClass =
  "mb-2 block text-sm font-semibold text-[#34463A] dark:text-[#DCE6DC]";

const inputClass =
  "w-full rounded-xl border border-[#D5DED4] bg-white px-4 py-3 text-[#26352D] placeholder:text-[#89958B] outline-none transition focus:border-[#789681] focus:ring-2 focus:ring-[#E5EDE4] dark:border-[#506052] dark:bg-[#202C24] dark:text-[#E8EEE8] dark:placeholder:text-[#A0ADA1] dark:focus:border-[#91AE96] dark:focus:ring-[#435348]";

const sectionClass =
  "border-t border-[#E2E8DE] pt-7 dark:border-[#435348]";

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Adds months without causing end-of-month date overflow.
function addMonthsClamped(date: Date, months: number) {
  const result = new Date(date);
  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(Math.min(originalDay, lastDay));

  return result;
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2 className="text-lg font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
        {title}
      </h2>
      <p className="mt-1 text-xs leading-5 text-[#68766B] dark:text-[#B5C1B6]">
        {description}
      </p>
    </div>
  );
}

export default function AddProductPage() {
  const router = useRouter();

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [subcategory, setSubcategory] = useState("");
  const [customSubcategory, setCustomSubcategory] = useState("");

  const [purchaseDate, setPurchaseDate] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("PKR");
  const [currencyOther, setCurrencyOther] = useState("");

  const [warrantyYears, setWarrantyYears] = useState("0");
  const [warrantyMonths, setWarrantyMonths] = useState("0");
  const [warrantyDays, setWarrantyDays] = useState("0");

  const [storeName, setStoreName] = useState("");
  const [storeLocation, setStoreLocation] = useState("");
  const [storeAddress, setStoreAddress] = useState("");

  const [receiptNotes, setReceiptNotes] = useState("");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setProductName("");
    setCategory("Electronics");
    setSubcategory("");
    setCustomSubcategory("");

    setPurchaseDate("");
    setPrice("");
    setCurrency("PKR");
    setCurrencyOther("");

    setWarrantyYears("0");
    setWarrantyMonths("0");
    setWarrantyDays("0");

    setStoreName("");
    setStoreLocation("");
    setStoreAddress("");

    setReceiptNotes("");
    setReceiptFile(null);
    setError("");

    const fileInput = document.getElementById(
      "receipt-file"
    ) as HTMLInputElement | null;

    if (fileInput) {
      fileInput.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const years = Number(warrantyYears);
    const months = Number(warrantyMonths);
    const days = Number(warrantyDays);

    const priceValue = price === "" ? null : Number(price);

    if (
      !Number.isInteger(years) ||
      years < 0 ||
      !Number.isInteger(months) ||
      months < 0 ||
      !Number.isInteger(days) ||
      days < 0
    ) {
      setError("Please enter valid warranty years, months and days.");
      return;
    }

    if (
      priceValue !== null &&
      (!Number.isFinite(priceValue) || priceValue < 0)
    ) {
      setError("Please enter a valid price.");
      return;
    }

    if (currency === "Other" && !currencyOther.trim()) {
      setError("Please enter the currency name.");
      return;
    }

    if (!subcategory) {
      setError("Please select a product subcategory.");
      return;
    }

    if (subcategory === "Other" && !customSubcategory.trim()) {
      setError("Please enter your product subcategory.");
      return;
    }

    if (!purchaseDate) {
      setError("Please enter a valid purchase date.");
      return;
    }

    const purchase = new Date(`${purchaseDate}T12:00:00`);

    if (Number.isNaN(purchase.getTime())) {
      setError("Please enter a valid purchase date.");
      return;
    }

    if (receiptFile) {
      const allowedTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
      ];

      if (!allowedTypes.includes(receiptFile.type)) {
        setError("Only PDF, JPG, JPEG and PNG receipts are allowed.");
        return;
      }

      if (receiptFile.size > 10 * 1024 * 1024) {
        setError("Receipt file must be smaller than 10 MB.");
        return;
      }
    }

    let expiry = addMonthsClamped(purchase, years * 12 + months);
    expiry.setDate(expiry.getDate() + days);

    const finalSubcategory =
      subcategory === "Other"
        ? customSubcategory.trim()
        : subcategory;

    setLoading(true);

    let receiptPath: string | null = null;

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setError("Please sign in again to add a product.");
        return;
      }

      // Verify subscription plan and developer status.
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("plan, is_developer")
        .eq("user_id", user.id)
        .single();

      if (profileError || !profile) {
        setError("Unable to verify your account. Please try again.");
        return;
      }

      // Preserve the existing Free Plan 10-product limit.
      const isDeveloper = profile.is_developer === true;
      const isFreeUser = profile.plan === "free" && !isDeveloper;

      if (isFreeUser) {
        const { count, error: countError } = await supabase
          .from("products")
          .select("id", { count: "exact", head: true })
          .eq("user_id", user.id);

        if (countError) {
          setError("Unable to check your product limit. Please try again.");
          return;
        }

        if ((count ?? 0) >= 10) {
          setError(
            "You have reached your Free Plan limit of 10 products. Visit Pricing Plans to learn about Pro."
          );
          return;
        }
      }

      // Upload receipt if provided.
      if (receiptFile) {
        const safeFileName = receiptFile.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        );

        receiptPath = `${user.id}/${crypto.randomUUID()}-${safeFileName}`;

        const { error: uploadError } = await supabase.storage
          .from("Receipts")
          .upload(receiptPath, receiptFile, {
            contentType: receiptFile.type,
            upsert: false,
          });

        if (uploadError) {
          setError(`Receipt upload failed: ${uploadError.message}`);
          return;
        }
      }

      const { error: insertError } = await supabase
        .from("products")
        .insert({
          user_id: user.id,
          product_name: productName.trim(),
          category,
          subcategory: finalSubcategory,
          purchase_date: formatDate(purchase),
          price: priceValue,
          currency: currency === "Other" ? "Other" : currency,
          currency_other:
            currency === "Other" ? currencyOther.trim() : null,
          warranty_years: years,
          warranty_months: years * 12 + months,
          warranty_days: days,
          warranty_expiry: formatDate(expiry),
          store_name: storeName.trim() || null,
          store_location: storeLocation.trim() || null,
          store_address: storeAddress.trim() || null,
          receipt_notes: receiptNotes.trim() || null,
          receipt_path: receiptPath,
        });

      if (insertError) {
        if (receiptPath) {
          await supabase.storage
            .from("Receipts")
            .remove([receiptPath]);

          receiptPath = null;
        }

        if (insertError.message.includes("FREE_PLAN_LIMIT_REACHED")) {
          setError(
            "You have reached your Free Plan limit of 10 products. Visit Pricing Plans to learn about Pro."
          );
        } else {
          setError(insertError.message);
        }

        return;
      }

      router.push("/dashboard/products");
      router.refresh();
    } catch {
      if (receiptPath) {
        const supabase = createClient();

        await supabase.storage
          .from("Receipts")
          .remove([receiptPath]);
      }

      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-w-0">

      {/* PAGE HEADING */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#789681] dark:text-[#A8C5AC]">
            Product Management
          </p>

          <h1 className="mt-1 text-2xl font-extrabold text-[#26352D] sm:text-3xl dark:text-[#E8EEE8]">
            Add New Product
          </h1>

          <p className="mt-2 text-sm text-[#68766B] dark:text-[#B5C1B6]">
            Save purchase details, warranties and receipts.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="rounded-xl border border-[#D5DED4] bg-white px-4 py-2.5 text-sm font-bold text-[#607D68] transition hover:bg-[#F0F5ED] dark:border-[#506052] dark:bg-[#2D3931] dark:text-[#B8CFB9] dark:hover:bg-[#35443A]"
        >
          ← Back
        </Link>
      </div>

      {/* FORM CARD */}
      <div className="rounded-3xl border border-[#E2E8DE] bg-white p-5 shadow-sm sm:p-8 dark:border-[#435348] dark:bg-[#2D3931]">

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* PRODUCT INFORMATION */}
          <section>
            <SectionHeading
              title="Product Information"
              description="Enter the basic details of your product."
            />

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div className="sm:col-span-2">
                <label className={labelClass}>Product Name *</label>

                <input
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Dell Laptop"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Category *</label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSubcategory("");
                    setCustomSubcategory("");
                  }}
                  className={`${inputClass} dark:[color-scheme:dark]`}
                >
                  {Object.keys(subcategories).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Subcategory *</label>

                <select
                  required
                  value={subcategory}
                  onChange={(e) => {
                    setSubcategory(e.target.value);
                    setCustomSubcategory("");
                  }}
                  className={`${inputClass} dark:[color-scheme:dark]`}
                >
                  <option value="">Select subcategory</option>

                  {subcategories[category].map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {subcategory === "Other" && (
                <div className="sm:col-span-2">
                  <label className={labelClass}>
                    Enter Subcategory *
                  </label>

                  <input
                    required
                    value={customSubcategory}
                    onChange={(e) => setCustomSubcategory(e.target.value)}
                    placeholder="Enter your subcategory"
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label className={labelClass}>Purchase Date *</label>

                <input
                  type="date"
                  required
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  className={`${inputClass} dark:[color-scheme:dark]`}
                />
              </div>

              <div>
                <label className={labelClass}>Price</label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter price"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Currency *</label>

                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className={`${inputClass} dark:[color-scheme:dark]`}
                >
                  <option value="PKR">PKR - Pakistani Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {currency === "Other" && (
                <div>
                  <label className={labelClass}>Other Currency *</label>

                  <input
                    required
                    value={currencyOther}
                    onChange={(e) => setCurrencyOther(e.target.value)}
                    placeholder="e.g. GBP"
                    className={inputClass}
                  />
                </div>
              )}
            </div>
          </section>

          {/* WARRANTY DETAILS */}
          <section className={sectionClass}>
            <SectionHeading
              title="Warranty Details"
              description="Enter the warranty duration. You can combine years, months and days."
            />

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">

              <div>
                <label className={labelClass}>Years</label>

                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={warrantyYears}
                  onChange={(e) => setWarrantyYears(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Months</label>

                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={warrantyMonths}
                  onChange={(e) => setWarrantyMonths(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Days</label>

                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={warrantyDays}
                  onChange={(e) => setWarrantyDays(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#DCE7D8] bg-[#F3F6F0] p-3 dark:border-[#506052] dark:bg-[#35443A]">
              <p className="text-xs leading-5 text-[#607D68] dark:text-[#B8CFB9]">
                Your warranty expiry date will be calculated automatically
                using the purchase date and warranty duration.
              </p>
            </div>
          </section>

          {/* STORE DETAILS */}
          <section className={sectionClass}>
            <SectionHeading
              title="Store Details"
              description="Add information about where you purchased the product."
            />

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Store Name</label>

                <input
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g. Electronics Store"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Store Location</label>

                <input
                  value={storeLocation}
                  onChange={(e) => setStoreLocation(e.target.value)}
                  placeholder="e.g. Lahore"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Store Address</label>

                <textarea
                  rows={2}
                  value={storeAddress}
                  onChange={(e) => setStoreAddress(e.target.value)}
                  placeholder="Enter store address (optional)"
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          {/* RECEIPT DETAILS */}
          <section className={sectionClass}>
            <SectionHeading
              title="Purchase Receipt"
              description="Keep your purchase proof safely stored."
            />

            <div className="mt-5">
              <label className={labelClass}>Receipt Notes</label>

              <textarea
                value={receiptNotes}
                onChange={(e) => setReceiptNotes(e.target.value)}
                placeholder="Additional purchase details..."
                rows={3}
                className={`${inputClass} resize-y`}
              />
            </div>

            <div className="mt-5">
              <label className={labelClass}>
                Upload Purchase Receipt (Optional)
              </label>

              <label className="group mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#B9CDB8] bg-[#F3F6F0] px-5 py-8 text-center transition hover:border-[#789681] hover:bg-[#E9EFE6] dark:border-[#607D68] dark:bg-[#35443A] dark:hover:border-[#91AE96] dark:hover:bg-[#435348]">

                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDE9D9] text-[#607D68] dark:bg-[#435348] dark:text-[#B8CFB9]">
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m17 8-5-5-5 5M12 3v12" />
                  </svg>
                </span>

                <span className="text-sm font-bold text-[#34463A] dark:text-[#E8EEE8]">
                  Click to upload your receipt
                </span>

                <span className="mt-2 text-xs text-[#68766B] dark:text-[#B5C1B6]">
                  PDF, JPG, JPEG or PNG · Maximum 10 MB
                </span>

                <input
                  id="receipt-file"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(e) =>
                    setReceiptFile(e.target.files?.[0] ?? null)
                  }
                  className="sr-only"
                />
              </label>

              {receiptFile && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#C9DDC8] bg-[#F0F6ED] p-3 dark:border-[#506D55] dark:bg-[#35483A]">
                  <p className="min-w-0 break-all text-sm font-medium text-[#496B50] dark:text-[#C5DFC6]">
                    ✓ {receiptFile.name}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setReceiptFile(null);

                      const fileInput = document.getElementById(
                        "receipt-file"
                      ) as HTMLInputElement | null;

                      if (fileInput) fileInput.value = "";
                    }}
                    className="shrink-0 text-xs font-bold text-red-600 hover:underline dark:text-red-400"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* ERROR MESSAGE */}
          {error && (
            <div
              role="alert"
              className="break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
            >
              <p>{error}</p>

              {error.includes("Free Plan limit") && (
                <Link
                  href="/dashboard/pricing"
                  className="mt-3 inline-flex font-bold text-[#607D68] underline dark:text-[#A8C5AC]"
                >
                  View Pricing Plans →
                </Link>
              )}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#E2E8DE] pt-6 dark:border-[#435348] sm:flex-row sm:justify-between">

            <button
              type="button"
              onClick={resetForm}
              disabled={loading}
              className="rounded-xl border border-[#D5DED4] bg-white px-5 py-3 font-bold text-[#607D68] transition hover:bg-[#F0F5ED] disabled:opacity-50 dark:border-[#506052] dark:bg-[#35443A] dark:text-[#C5D5C5] dark:hover:bg-[#435348]"
            >
              Reset Form
            </button>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="rounded-xl border border-[#D5DED4] bg-white px-5 py-3 text-center font-bold text-[#607D68] transition hover:bg-[#F0F5ED] dark:border-[#506052] dark:bg-[#35443A] dark:text-[#C5D5C5] dark:hover:bg-[#435348]"
              >
                Back
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#607D68] px-7 py-3 font-bold text-white shadow-lg shadow-[#607D68]/20 transition hover:-translate-y-0.5 hover:bg-[#506D58] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
              >
                {loading ? "Saving Product..." : "Save Product"}
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-[#89958B] dark:text-[#A0ADA1]">
            Your product details will be saved securely.
          </p>
        </form>
      </div>

      <footer className="mt-7 border-t border-[#E2E8DE] py-6 text-center text-xs text-[#68766B] dark:border-[#435348] dark:text-[#A0ADA1]">
        © 2026 ProofPocket. Your purchases, your protection.
      </footer>
    </section>
  );
}
