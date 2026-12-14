
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "../lib/supabase";

function ThemeIcon({ darkMode }: { darkMode: boolean }) {
  return darkMode ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-200 group-hover:-translate-x-1"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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

  const inputClass =
    "w-full rounded-xl border border-[#D5DED4] bg-[#FAFBF7] px-4 py-3.5 text-[#26352D] placeholder:text-[#929D93] outline-none transition focus:border-[#789681] focus:ring-2 focus:ring-[#789681]/20 dark:border-[#506052] dark:bg-[#26332A] dark:text-[#E8EEE8] dark:placeholder:text-[#9EADA0] dark:focus:border-[#91AE96] dark:focus:ring-[#91AE96]/20";

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F5F5EF] px-4 py-10 text-[#26352D] transition-colors duration-300 dark:bg-[#202923] dark:text-[#E8EEE8]">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#A9BEA8]/25 blur-[110px] dark:bg-[#789681]/10" />

      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#D5C9A8]/25 blur-[120px] dark:bg-[#A9BEA8]/10" />

      {/* THEME TOGGLE */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle light and dark mode"
        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE5DA] bg-[#EDF1E9] text-[#607D68] shadow-sm transition hover:bg-[#E1E9DF] dark:border-[#506052] dark:bg-[#354239] dark:text-[#D8C58D] dark:hover:bg-[#405044]"
      >
        {!themeLoaded ? <ThemeIcon darkMode={false} /> : <ThemeIcon darkMode={darkMode} />}
      </button>

      {/* LOGIN CARD */}
      <div className="relative w-full max-w-md rounded-[2rem] border border-[#E1E7DE] bg-white/95 p-6 shadow-2xl shadow-[#26352D]/10 backdrop-blur-xl transition-colors duration-300 sm:p-10 dark:border-[#435348] dark:bg-[#2D3931]/95 dark:shadow-black/20">

        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-[#40594A] dark:text-[#E8EEE8]"
        >
          Proof<span className="text-[#789681] dark:text-[#A8C5AC]">Pocket</span>.
        </Link>

        <div className="mt-9">
          <p className="text-sm font-bold uppercase tracking-widest text-[#607D68] dark:text-[#A8C5AC]">
            Welcome Back
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
            Sign in to your account
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#718075] dark:text-[#B5C1B6]">
            Access your personal warranty and receipt vault.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          {/* EMAIL */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#40594A] dark:text-[#D5E1D6]">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label className="text-sm font-semibold text-[#40594A] dark:text-[#D5E1D6]">
                Password
              </label>

              <Link
                href="/forgot-password"
                className="text-xs font-extrabold text-[#607D68] transition hover:text-[#40594A] hover:underline dark:text-[#A8C5AC] dark:hover:text-white sm:text-sm"
              >
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className={`${inputClass} pr-20`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#607D68] transition hover:text-[#40594A] dark:text-[#A8C5AC] dark:hover:text-white"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {/* SIGN IN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#789681] py-3.5 font-extrabold text-[#202923] shadow-lg shadow-[#607D68]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#91AE96] hover:shadow-xl hover:shadow-[#607D68]/30 focus:outline-none focus:ring-4 focus:ring-[#91AE96]/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-[#A8C5AC] dark:text-[#202923] dark:hover:bg-[#BCD2BF]"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* SIGNUP LINK */}
        <div className="mt-7 text-center text-sm text-[#718075] dark:text-[#B5C1B6]">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="font-extrabold text-[#526F5A] transition hover:underline dark:text-[#A8C5AC]"
          >
            Create Account
          </Link>
        </div>

        {/* BACK TO HOME */}
        <div className="mt-8 border-t border-[#E1E7DE] pt-6 text-center dark:border-[#506052]">
          <Link
            href="/"
            className="group inline-flex items-center justify-center gap-2 text-sm font-bold text-[#78867B] transition hover:text-[#607D68] dark:text-[#B5C1B6] dark:hover:text-[#A8C5AC]"
          >
            <ArrowLeftIcon />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
