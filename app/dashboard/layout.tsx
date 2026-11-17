
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Icon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="5" rx="2" />
          <rect x="13" y="10" width="8" height="11" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
        </svg>
      );

    case "products":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 8 9 5 9-5" />
          <path d="M3 8v9l9 5 9-5V8" />
          <path d="M12 13v9" />
        </svg>
      );

    case "add":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );

    case "pricing":
      return (
        <svg {...common}>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );

    default:
      return null;
  }
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  );
}

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "My Products", href: "/dashboard/products", icon: "products" },
  { label: "Add Product", href: "/dashboard/add-product", icon: "add" },
  { label: "Pricing Plans", href: "/dashboard/pricing", icon: "pricing" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("proofpocket-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const nextTheme = !darkMode;

    setDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem(
      "proofpocket-theme",
      nextTheme ? "dark" : "light"
    );
  }

  function isActive(href: string) {
    return (
      pathname === href ||
      (href !== "/dashboard" && pathname.startsWith(href))
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5EF] text-[#26352D] transition-colors duration-300 dark:bg-[#202923] dark:text-[#E8EEE8]">

      {/* Header */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-[#E2E8DE] bg-white/95 px-4 backdrop-blur-xl md:px-8 dark:border-[#435348] dark:bg-[#2D3931]/95">

        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#607D68] text-lg font-extrabold text-white shadow-sm dark:bg-[#91AE96] dark:text-[#202923]">
            P
          </div>

          <span className="text-xl font-extrabold tracking-tight text-[#26352D] dark:text-[#E8EEE8]">
            Proof<span className="text-[#789681] dark:text-[#A8C5AC]">Pocket</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-[#68766B] sm:block dark:text-[#B5C1B6]">
            Your Workspace
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark mode"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5D9] bg-[#F5F7F1] text-[#607D68] transition hover:bg-[#E9EFE6] dark:border-[#506052] dark:bg-[#35443A] dark:text-[#B8CFB9] dark:hover:bg-[#435348]"
          >
            <ThemeIcon dark={darkMode} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="flex gap-2 overflow-x-auto border-b border-[#E2E8DE] bg-white px-4 py-3 md:hidden dark:border-[#435348] dark:bg-[#2D3931]"
      >
        {navigation.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                active
                  ? "bg-[#607D68] text-white dark:bg-[#91AE96] dark:text-[#202923]"
                  : "bg-[#F3F5EF] text-[#607166] hover:bg-[#E9EFE6] dark:bg-[#35443A] dark:text-[#C4D0C5] dark:hover:bg-[#435348]"
              }`}
            >
              <Icon name={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex">

        {/* Desktop Sidebar */}
        <aside className="hidden min-h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-[#E2E8DE] bg-white p-4 md:block dark:border-[#435348] dark:bg-[#2D3931]">

          <p className="mb-4 px-3 pt-3 text-xs font-bold uppercase tracking-widest text-[#89958B] dark:text-[#A0ADA1]">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[#607D68] text-white shadow-md shadow-[#607D68]/20 dark:bg-[#91AE96] dark:text-[#202923] dark:shadow-black/10"
                      : "text-[#68766B] hover:bg-[#F0F4ED] hover:text-[#405B47] dark:text-[#C0CCC1] dark:hover:bg-[#35443A] dark:hover:text-[#E8EEE8]"
                  }`}
                >
                  <Icon name={item.icon} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Information Card */}
          <div className="mt-10 rounded-2xl border border-[#DCE7D8] bg-[#F0F5ED] p-4 dark:border-[#506052] dark:bg-[#35443A]">

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#DDE9D9] text-[#607D68] dark:bg-[#435348] dark:text-[#B8CFB9]">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <p className="text-sm font-bold text-[#344B38] dark:text-[#DCE8DC]">
              Keep Everything Safe
            </p>

            <p className="mt-2 text-xs leading-5 text-[#68766B] dark:text-[#B5C1B6]">
              Manage your receipts and warranties securely in one organized place.
            </p>
          </div>

          <div className="mt-8 border-t border-[#E5EAE2] px-3 pt-5 dark:border-[#435348]">
            <p className="text-xs text-[#89958B] dark:text-[#A0ADA1]">
              ProofPocket
            </p>
            <p className="mt-1 text-xs font-medium text-[#607D68] dark:text-[#A8C5AC]">
              Your purchases, protected.
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-h-[calc(100vh-4rem)] min-w-0 flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
