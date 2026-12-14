
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "../lib/supabase";

type Counts = {
  total: number;
  active: number;
  expiring: number;
  expired: number;
};

function StatIcon({ type }: { type: string }) {
  const props = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "products":
      return (
        <svg {...props}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" />
        </svg>
      );

    case "active":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "expiring":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "expired":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-6 6m0-6 6 6" />
        </svg>
      );

    case "report":
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-5 5" />
        </svg>
      );

    default:
      return null;
  }
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [counts, setCounts] = useState<Counts>({
    total: 0,
    active: 0,
    expiring: 0,
    expired: 0,
  });

  useEffect(() => {
    async function loadDashboard() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("warranty_expiry");

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let active = 0;
      let expiring = 0;
      let expired = 0;

      for (const product of data ?? []) {
        if (!product.warranty_expiry) {
          continue;
        }

        const expiry = new Date(
          `${product.warranty_expiry}T00:00:00`
        );

        const daysLeft = Math.ceil(
          (expiry.getTime() - today.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        if (daysLeft < 0) expired++;
        else if (daysLeft <= 30) expiring++;
        else active++;
      }

      setCounts({
        total: data?.length ?? 0,
        active,
        expiring,
        expired,
      });

      setLoading(false);
    }

    loadDashboard();
  }, []);

  const percentage = (value: number) =>
    counts.total > 0
      ? Math.round((value / counts.total) * 100)
      : 0;

  const statCards = [
    {
      label: "Total Products",
      value: counts.total,
      icon: "products",
      description: "Products in your pocket",
      iconClass:
        "bg-[#E9EFE6] text-[#607D68] dark:bg-[#435348] dark:text-[#B8CFB9]",
      barClass: "bg-[#789681]",
      trackClass: "bg-[#E9EFE6] dark:bg-[#435348]",
    },
    {
      label: "Active Warranties",
      value: counts.active,
      icon: "active",
      description: "Currently protected",
      iconClass:
        "bg-[#E4EFE4] text-[#527B59] dark:bg-[#354F3B] dark:text-[#A8C5AC]",
      barClass: "bg-[#6F9A75]",
      trackClass: "bg-[#E4EFE4] dark:bg-[#435348]",
    },
    {
      label: "Expiring Soon",
      value: counts.expiring,
      icon: "expiring",
      description: "Within the next 30 days",
      iconClass:
        "bg-[#F7EEDB] text-[#A47A35] dark:bg-[#51452F] dark:text-[#E7C88D]",
      barClass: "bg-[#C49A50]",
      trackClass: "bg-[#F7EEDB] dark:bg-[#51452F]",
    },
    {
      label: "Expired Warranties",
      value: counts.expired,
      icon: "expired",
      description: "Coverage has ended",
      iconClass:
        "bg-[#F6E7E4] text-[#B45D52] dark:bg-[#503735] dark:text-[#E6A49B]",
      barClass: "bg-[#C7796E]",
      trackClass: "bg-[#F6E7E4] dark:bg-[#503735]",
    },
  ];

  return (
    <section className="min-w-0">

      {/* WELCOME BANNER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#526F59] via-[#607D68] to-[#789681] p-5 text-white shadow-xl shadow-[#344B38]/15 sm:rounded-3xl sm:p-7 md:p-9 dark:from-[#354B3B] dark:via-[#435D49] dark:to-[#607D68]">

        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#DCE9D8]/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="min-w-0">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#F0F5ED] sm:text-xs">
              YOUR PERSONAL WORKSPACE
            </span>

            <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:mt-5 sm:text-3xl md:text-4xl">
              Welcome to Your Dashboard
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#E4ECE2] sm:leading-7 md:text-base">
              Everything about your purchases, receipts and warranties,
              all organized in one place.
            </p>
          </div>

          <Link
            href="/dashboard/add-product"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F5F5EF] px-5 py-3.5 text-sm font-extrabold text-[#405B47] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-white sm:w-fit"
          >
            <span className="text-xl">＋</span>
            Add Product
          </Link>
        </div>

        <div className="relative mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/20 pt-5 text-xs text-[#E4ECE2] sm:mt-8 sm:gap-6 sm:text-sm">
          <span>Digital Receipt Vault</span>
          <span>Warranty Tracking</span>
          <span>Expiry Monitoring</span>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div
          role="alert"
          className="mt-5 break-words rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* STATISTICS HEADING */}
      <div className="mt-7 flex flex-wrap items-end justify-between gap-2 sm:mt-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#789681] dark:text-[#A8C5AC]">
            Overview
          </p>

          <h2 className="mt-1 text-xl font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
            Your Statistics
          </h2>
        </div>

        <span className="text-[11px] text-[#89958B] dark:text-[#A0ADA1] sm:text-xs">
          Live account data
        </span>
      </div>

      {/* STATISTICS CARDS */}
      <div className="mt-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="group min-w-0 rounded-2xl border border-[#E2E8DE] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#344B38]/5 sm:p-5 dark:border-[#435348] dark:bg-[#2D3931] dark:hover:shadow-black/20"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${stat.iconClass}`}
              >
                <StatIcon type={stat.icon} />
              </div>

              <span className="text-[10px] font-semibold text-[#89958B] sm:text-xs dark:text-[#A0ADA1]">
                {loading ? "..." : "LIVE"}
              </span>
            </div>

            <p className="mt-4 break-words text-xs font-medium text-[#68766B] sm:mt-5 sm:text-sm dark:text-[#C0CCC1]">
              {stat.label}
            </p>

            <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#26352D] dark:text-[#E8EEE8]">
              {loading ? "—" : stat.value}
            </h3>

            <p className="mt-1 min-h-8 text-[11px] leading-5 text-[#89958B] sm:text-xs dark:text-[#A0ADA1]">
              {stat.description}
            </p>

            <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${stat.trackClass}`}>
              <div
                className={`h-full rounded-full transition-all duration-1000 ${stat.barClass}`}
                style={{
                  width: loading ? "0%" : `${percentage(stat.value)}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* LOWER DASHBOARD PANELS */}
      <div className="mt-6 grid min-w-0 gap-5 sm:mt-8 sm:gap-6 xl:grid-cols-2">

        {/* WARRANTY HEALTH */}
        <div className="min-w-0 rounded-2xl border border-[#E2E8DE] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-7 dark:border-[#435348] dark:bg-[#2D3931]">

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#789681] sm:text-xs dark:text-[#A8C5AC]">
                Protection Report
              </p>

              <h2 className="mt-2 text-lg font-extrabold text-[#26352D] sm:text-xl dark:text-[#E8EEE8]">
                Warranty Health
              </h2>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9EFE6] text-[#607D68] dark:bg-[#435348] dark:text-[#B8CFB9]">
              <StatIcon type="report" />
            </div>
          </div>

          <div className="mt-6 sm:mt-7">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-3xl font-extrabold text-[#26352D] sm:text-4xl dark:text-[#E8EEE8]">
                  {loading ? "—" : `${percentage(counts.active)}%`}
                </p>

                <p className="mt-1 text-xs text-[#68766B] sm:text-sm dark:text-[#B5C1B6]">
                  Active warranty share
                </p>
              </div>

              <span className="text-[11px] text-[#89958B] sm:text-xs dark:text-[#A0ADA1]">
                {loading ? "—" : counts.total} total products
              </span>
            </div>

            {/* SINGLE STACKED GRAPH */}
            <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-[#E9EFE6] dark:bg-[#435348]">
              {!loading && counts.total > 0 && (
                <>
                  <div
                    className="bg-[#6F9A75] transition-all duration-1000"
                    style={{
                      width: `${(counts.active / counts.total) * 100}%`,
                    }}
                    title={`Active: ${counts.active}`}
                  />

                  <div
                    className="bg-[#C49A50] transition-all duration-1000"
                    style={{
                      width: `${(counts.expiring / counts.total) * 100}%`,
                    }}
                    title={`Expiring Soon: ${counts.expiring}`}
                  />

                  <div
                    className="bg-[#C7796E] transition-all duration-1000"
                    style={{
                      width: `${(counts.expired / counts.total) * 100}%`,
                    }}
                    title={`Expired: ${counts.expired}`}
                  />
                </>
              )}
            </div>

            {/* GRAPH LEGEND */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#6F9A75]" />
                <span className="text-xs text-[#68766B] dark:text-[#D0DAD0]">
                  Active
                </span>
                <span className="text-xs font-bold text-[#607D68] dark:text-[#A8C5AC]">
                  {loading ? "—" : counts.active}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#C49A50]" />
                <span className="text-xs text-[#68766B] dark:text-[#D0DAD0]">
                  Expiring Soon
                </span>
                <span className="text-xs font-bold text-[#A47A35] dark:text-[#E7C88D]">
                  {loading ? "—" : counts.expiring}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#C7796E]" />
                <span className="text-xs text-[#68766B] dark:text-[#D0DAD0]">
                  Expired
                </span>
                <span className="text-xs font-bold text-[#B45D52] dark:text-[#E6A49B]">
                  {loading ? "—" : counts.expired}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="min-w-0 rounded-2xl border border-[#E2E8DE] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-7 dark:border-[#435348] dark:bg-[#2D3931]">

          <p className="text-[10px] font-bold uppercase tracking-widest text-[#789681] sm:text-xs dark:text-[#A8C5AC]">
            Get Things Done
          </p>

          <h2 className="mt-2 text-lg font-extrabold text-[#26352D] sm:text-xl dark:text-[#E8EEE8]">
            Quick Actions
          </h2>

          <p className="mt-2 text-xs leading-6 text-[#68766B] sm:text-sm dark:text-[#B5C1B6]">
            Manage your purchase records with just a few clicks.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-7 sm:gap-4">

            <Link
              href="/dashboard/add-product"
              className="group min-w-0 rounded-2xl border border-[#DCE7D8] bg-[#F3F6F0] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#A8BFA9] hover:shadow-lg hover:shadow-[#607D68]/10 sm:p-5 dark:border-[#506052] dark:bg-[#35443A] dark:hover:border-[#789681]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#607D68] text-xl text-white shadow-lg shadow-[#607D68]/20 transition group-hover:scale-110 dark:bg-[#91AE96] dark:text-[#202923]">
                ＋
              </div>

              <h3 className="mt-4 font-extrabold text-[#34463A] dark:text-[#E8EEE8]">
                Add Product
              </h3>

              <p className="mt-2 text-xs leading-5 text-[#68766B] dark:text-[#B5C1B6]">
                Save a new purchase and its warranty details.
              </p>

              <p className="mt-3 text-sm font-bold text-[#607D68] dark:text-[#A8C5AC]">
                Add Now →
              </p>
            </Link>

            <Link
              href="/dashboard/products"
              className="group min-w-0 rounded-2xl border border-[#DCE7D8] bg-[#F3F6F0] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#A8BFA9] hover:shadow-lg hover:shadow-[#607D68]/10 sm:p-5 dark:border-[#506052] dark:bg-[#35443A] dark:hover:border-[#789681]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#789681] text-xl text-white shadow-lg shadow-[#607D68]/20 transition group-hover:scale-110 dark:bg-[#607D68]">
                <StatIcon type="products" />
              </div>

              <h3 className="mt-4 font-extrabold text-[#34463A] dark:text-[#E8EEE8]">
                View Products
              </h3>

              <p className="mt-2 text-xs leading-5 text-[#68766B] dark:text-[#B5C1B6]">
                Browse, edit and manage your saved products.
              </p>

              <p className="mt-3 text-sm font-bold text-[#607D68] dark:text-[#A8C5AC]">
                Explore →
              </p>
            </Link>
          </div>

          <div className="mt-4 rounded-2xl bg-[#F3F6F0] p-3 sm:mt-5 sm:p-4 dark:bg-[#35443A]">
            <div className="flex items-start gap-3">
              <span className="shrink-0 text-[#607D68] dark:text-[#A8C5AC]">
                <StatIcon type="active" />
              </span>

              <div className="min-w-0">
                <p className="text-sm font-bold text-[#34463A] dark:text-[#E8EEE8]">
                  Stay Organized
                </p>

                <p className="mt-1 text-xs leading-5 text-[#68766B] dark:text-[#B5C1B6]">
                  Keep your purchase receipts safe and your warranty
                  information up to date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-[#E2E8DE] py-6 text-center sm:mt-8 sm:flex-row sm:text-left dark:border-[#435348]">
        <p className="text-[11px] text-[#68766B] sm:text-xs dark:text-[#B5C1B6]">
          © 2026 ProofPocket. Your purchases, your protection.
        </p>

        <p className="text-[11px] text-[#89958B] sm:text-xs dark:text-[#A0ADA1]">
          Personal Warranty Organizer
        </p>
      </div>
    </section>
  );
}
