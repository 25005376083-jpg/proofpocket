
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function Icon({
  name,
  size = 24,
}: {
  name: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "folder":
      return <svg {...common}><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /></svg>;

    case "shield":
      return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>;

    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;

    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;

    case "laptop":
      return <svg {...common}><rect x="4" y="4" width="16" height="12" rx="2" /><path d="M2 20h20l-2-4H4l-2 4Z" /></svg>;

    case "mobile":
      return <svg {...common}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>;

    case "user":
      return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></svg>;

    case "receipt":
      return <svg {...common}><path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>;

    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;

    case "sun":
      return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;

    case "moon":
      return <svg {...common}><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" /></svg>;

    default:
      return null;
  }
}

const features = [
  {
    icon: "folder",
    title: "Digital Receipt Vault",
    description: "Keep all your purchase receipts organized in one secure digital place.",
  },
  {
    icon: "shield",
    title: "Warranty Protection",
    description: "Track warranty periods and stay informed before your coverage expires.",
  },
  {
    icon: "clock",
    title: "Expiry Reminders",
    description: "Identify warranties that are expiring soon and take action on time.",
  },
  {
    icon: "search",
    title: "Easy Organization",
    description: "Find your products and purchase details whenever you need them.",
  },
];

const stats = [
  { label: "Total Products", value: "12", color: "text-[#607D68] dark:text-[#A8C5AC]" },
  { label: "Active Warranties", value: "08", color: "text-emerald-700 dark:text-emerald-300" },
  { label: "Expiring Soon", value: "02", color: "text-amber-600 dark:text-amber-300" },
  { label: "Expired", value: "02", color: "text-rose-600 dark:text-rose-300" },
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Register to access your personal dashboard.",
    icon: "user",
  },
  {
    number: "02",
    title: "Add Your Purchases",
    description: "Save product details and upload receipts.",
    icon: "receipt",
  },
  {
    number: "03",
    title: "Track Your Warranties",
    description: "Monitor warranty status and expiry dates.",
    icon: "shield",
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("proofpocket-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setThemeLoaded(true);
  }, []);

  function toggleTheme() {
    const nextTheme = !darkMode;

    setDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("proofpocket-theme", nextTheme ? "dark" : "light");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F5EF] text-[#26352D] transition-colors duration-300 dark:bg-[#202923] dark:text-[#E8EEE8]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#E3E8DF] bg-[#F5F5EF]/90 backdrop-blur-xl dark:border-[#3B4A40] dark:bg-[#202923]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">

          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            Proof<span className="text-[#789681] dark:text-[#A8C5AC]">Pocket</span>
            <span className="text-[#A8B9A6]">.</span>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-semibold text-[#65756A] dark:text-[#C0CCC1] md:flex">
            <a href="#features" className="transition hover:text-[#789681] dark:hover:text-[#A8C5AC]">Features</a>
            <a href="#how-it-works" className="transition hover:text-[#789681] dark:hover:text-[#A8C5AC]">How It Works</a>
            <a href="#about" className="transition hover:text-[#789681] dark:hover:text-[#A8C5AC]">About</a>
          </div>

          <div className="flex items-center gap-3">

            {/* THEME TOGGLE */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark mode"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE5DA] bg-[#EDF1E9] text-[#607D68] transition hover:bg-[#E1E9DF] dark:border-[#506052] dark:bg-[#354239] dark:text-[#D8C58D] dark:hover:bg-[#405044]"
            >
              {!themeLoaded ? (
                <Icon name="sun" size={20} />
              ) : darkMode ? (
                <Icon name="sun" size={20} />
              ) : (
                <Icon name="moon" size={20} />
              )}
            </button>

            <Link
              href="/login"
              className="hidden text-sm font-semibold text-[#40594A] transition hover:text-[#789681] dark:text-[#D5E1D6] sm:block"
            >
              Login
            </Link>

            <Link
  href="/signup"
  className="group inline-flex items-center gap-2 rounded-xl bg-[#607D68] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#607D68]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#506D59] dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
>
  Get Started

  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="transition-transform duration-200 group-hover:translate-x-1"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
</Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative isolate">
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#A9BEA8]/25 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-20 -z-10 h-96 w-96 rounded-full bg-[#D5C9A8]/25 blur-[120px] dark:bg-[#789681]/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

          <div className="hero-content">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D6E2D5] bg-[#E9EFE6] px-4 py-2 text-sm font-semibold text-[#506D59] dark:border-[#506D59] dark:bg-[#34463A] dark:text-[#C5D8C6]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#789681]" />
              Your purchases. Your protection.
            </div>

            <h1 className="mt-8 text-5xl font-black leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
              Never Lose a
              <span className="mt-2 block text-[#789681] dark:text-[#A8C5AC]">
                Warranty Again.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#68766B] dark:text-[#B5C1B6] md:text-lg">
              Your purchases deserve protection. Organize receipts, manage
              product warranties and keep every important purchase detail
              in one smart digital pocket.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="group rounded-xl bg-[#607D68] px-7 py-4 font-bold text-white shadow-xl shadow-[#607D68]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#506D59] dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
              >
                Start Protecting Your Purchases
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-[#D5DED4] bg-white/70 px-7 py-4 font-bold text-[#40594A] transition duration-300 hover:-translate-y-1 hover:border-[#91AE96] dark:border-[#506052] dark:bg-[#2D3931] dark:text-[#E0E9E0] dark:hover:border-[#91AE96]"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-[#718075] dark:text-[#B5C1B6]">
              <span className="flex items-center gap-2"><Icon name="check" size={16} /> Easy to use</span>
              <span className="flex items-center gap-2"><Icon name="check" size={16} /> Secure storage</span>
              <span className="flex items-center gap-2"><Icon name="check" size={16} /> All in one place</span>
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="dashboard-float relative">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[#A9BEA8]/30 to-[#D5C9A8]/30 blur-2xl" />

            <div className="rounded-[2rem] border border-[#E1E7DE] bg-white/90 p-5 shadow-2xl shadow-[#26352D]/10 backdrop-blur-xl dark:border-[#435348] dark:bg-[#2D3931]/95 dark:shadow-black/20 md:p-7">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#78867B] dark:text-[#B5C1B6]">Your Protection Overview</p>
                  <h2 className="mt-1 text-2xl font-extrabold">My Pocket</h2>
                </div>

                <span className="rounded-full border border-[#C8DCCB] bg-[#EDF4ED] px-3 py-1.5 text-xs font-bold text-[#507358] dark:border-[#506D59] dark:bg-[#3B5140] dark:text-[#C5D8C6]">
                  ● Demo Preview
                </span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-[#EDF0EA] bg-[#F7F8F3] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#435348] dark:bg-[#354239]"
                  >
                    <p className="text-xs text-[#78867B] dark:text-[#B5C1B6] sm:text-sm">{stat.label}</p>
                    <p className={`mt-3 text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E1E7DE] p-5 dark:border-[#506052]">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">Upcoming Expirations</h3>
                  <span className="text-xs font-semibold text-[#607D68] dark:text-[#A8C5AC]">Preview</span>
                </div>

                <div className="mt-5 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6EEE5] text-[#607D68] dark:bg-[#405444] dark:text-[#C5D8C6]">
                        <Icon name="laptop" size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Laptop Warranty</p>
                        <p className="text-xs text-[#78867B] dark:text-[#B5C1B6]">Dell Inspiron</p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">12 days left</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6EEE5] text-[#607D68] dark:bg-[#405444] dark:text-[#C5D8C6]">
                        <Icon name="mobile" size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Mobile Warranty</p>
                        <p className="text-xs text-[#78867B] dark:text-[#B5C1B6]">Samsung Galaxy</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#E5F0E5] px-3 py-1.5 text-xs font-bold text-[#507358] dark:bg-[#405444] dark:text-[#C5D8C6]">Active</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#EDF2EA] p-4 dark:bg-[#35463A]">
                <span className="text-[#607D68] dark:text-[#A8C5AC]"><Icon name="shield" size={21} /></span>
                <p className="text-xs leading-5 text-[#65756A] dark:text-[#C0CCC1]">
                  Your purchase information, organized in one place.
                </p>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 hidden animate-bounce rounded-xl border border-[#E1E7DE] bg-white px-4 py-3 text-sm font-bold text-[#40594A] shadow-xl dark:border-[#506052] dark:bg-[#354239] dark:text-[#E0E9E0] sm:block">
              <span className="mr-2 inline-block text-[#789681]">✓</span>
              Warranty Protected
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-y border-[#E3E8DF] bg-[#FAFAF6] px-6 py-24 dark:border-[#3B4A40] dark:bg-[#252F28] md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#607D68] dark:text-[#A8C5AC]">WHY PROOFPOCKET?</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              Everything You Need to
              <span className="block text-[#789681] dark:text-[#A8C5AC]">Protect Your Purchases</span>
            </h2>
            <p className="mt-5 leading-8 text-[#68766B] dark:text-[#B5C1B6]">
              A simple and organized way to manage your receipts and warranties.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="feature-card group rounded-3xl border border-[#E1E7DE] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#A8BDA7] hover:shadow-2xl hover:shadow-[#607D68]/10 dark:border-[#435348] dark:bg-[#2D3931] dark:hover:border-[#789681]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F0E7] text-[#607D68] transition duration-300 group-hover:scale-110 dark:bg-[#405444] dark:text-[#C5D8C6]">
                  <Icon name={feature.icon} size={27} />
                </div>
                <h3 className="mt-6 text-lg font-extrabold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68766B] dark:text-[#B5C1B6]">{feature.description}</p>
                <div className="mt-5 h-1 w-10 rounded-full bg-[#91AE96] transition-all duration-300 group-hover:w-20 dark:bg-[#789681]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative overflow-hidden px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-[#607D68] dark:text-[#A8C5AC]">SIMPLE PROCESS</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">How ProofPocket Works</h2>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group rounded-3xl border border-[#E1E7DE] bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#435348] dark:bg-[#2D3931]"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#607D68] text-white shadow-lg shadow-[#607D68]/20 transition duration-300 group-hover:rotate-6 group-hover:scale-110 dark:bg-[#91AE96] dark:text-[#202923]">
                  <Icon name={step.icon} size={29} />
                </div>
                <p className="mt-6 text-sm font-extrabold tracking-widest text-[#607D68] dark:text-[#A8C5AC]">STEP {step.number}</p>
                <h3 className="mt-3 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68766B] dark:text-[#B5C1B6]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section id="about" className="px-6 pb-20 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#506D59] via-[#607D68] to-[#40594A] px-7 py-16 text-center text-white shadow-2xl shadow-[#26352D]/15 dark:from-[#35483A] dark:via-[#405744] dark:to-[#2D3C31] md:px-16 md:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#DCE8D9]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-[#D5C9A8]/15 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-bold tracking-[0.2em] text-[#E0E9DF]">YOUR DIGITAL PURCHASE COMPANION</p>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold md:text-5xl">Keep Every Purchase Protected.</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#E0E9DF]">
              ProofPocket brings your receipts and warranty information together
              so you can stay organized and make informed decisions.
            </p>
            <Link href="/signup" className="mt-9 inline-block rounded-xl bg-[#F5F5EF] px-8 py-4 font-bold text-[#40594A] shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white">
              Get Started Today →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E3E8DF] bg-[#FAFAF6] px-6 py-9 dark:border-[#3B4A40] dark:bg-[#1C251F] md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="text-xl font-extrabold">
            Proof<span className="text-[#789681] dark:text-[#A8C5AC]">Pocket</span>
            <span className="text-[#A8B9A6]">.</span>
          </Link>
          <p className="text-center text-sm text-[#78867B] dark:text-[#B5C1B6]">
            © 2026 ProofPocket. All rights reserved.
          </p>
          <div className="flex gap-5 text-sm font-medium text-[#78867B] dark:text-[#B5C1B6]">
            <Link href="/login" className="transition hover:text-[#607D68] dark:hover:text-[#A8C5AC]">Login</Link>
            <Link href="/signup" className="transition hover:text-[#607D68] dark:hover:text-[#A8C5AC]">Sign Up</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
