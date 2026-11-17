
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [themeLoaded, setThemeLoaded] = useState(false);

  const verificationStarted = useRef(false);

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

  useEffect(() => {
    if (verificationStarted.current) return;
    verificationStarted.current = true;

    const supabase = createClient();

    async function verifyResetLink() {
      try {
        const url = new URL(window.location.href);
        const code = url.searchParams.get("code");

        if (code) {
          const { error } =
            await supabase.auth.exchangeCodeForSession(code);

          if (error) {
            setError(
              "Reset link is invalid or expired. Please request a new link."
            );
            return;
          }

          window.history.replaceState(
            {},
            document.title,
            "/reset-password"
          );
        }

        const { data, error } = await supabase.auth.getSession();

        if (error || !data.session) {
          setError(
            "Reset link is invalid or expired. Please request a new link."
          );
        }
      } catch {
        setError("Unable to verify reset link. Please request a new one.");
      } finally {
        setChecking(false);
      }
    }

    verifyResetLink();
  }, []);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setSuccess(true);
      await supabase.auth.signOut();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#D5DED4] bg-[#FAFBF7] px-4 py-3.5 text-[#26352D] placeholder:text-[#929D93] outline-none transition focus:border-[#789681] focus:ring-2 focus:ring-[#789681]/20 dark:border-[#506052] dark:bg-[#26332A] dark:text-[#E8EEE8] dark:placeholder:text-[#9EADA0] dark:focus:border-[#91AE96] dark:focus:ring-[#91AE96]/20";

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
        className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE5DA] bg-[#EDF1E9] text-[#607D68] shadow-sm transition hover:bg-[#E1E9DF] dark:border-[#506052] dark:bg-[#354239] dark:text-[#D8C58D] dark:hover:bg-[#405044]"
      >
        {!themeLoaded ? <ThemeIcon darkMode={false} /> : <ThemeIcon darkMode={darkMode} />}
      </button>

      {/* RESET PASSWORD CARD */}
      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-[#E1E7DE] bg-white/95 p-6 shadow-2xl shadow-[#26352D]/10 backdrop-blur-xl transition-colors duration-300 sm:p-10 dark:border-[#435348] dark:bg-[#2D3931]/95 dark:shadow-black/20">

        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-[#40594A] dark:text-[#E8EEE8]"
        >
          Proof<span className="text-[#789681] dark:text-[#A8C5AC]">Pocket</span>.
        </Link>

        {/* HEADING */}
        <div className="mt-9">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#607D68] dark:text-[#A8C5AC]">
            Account Recovery
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#26352D] dark:text-[#E8EEE8]">
            Set New Password
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#718075] dark:text-[#B5C1B6]">
            Create a new password for your ProofPocket account.
          </p>
        </div>

        {/* VERIFYING */}
        {checking ? (
          <p className="mt-8 rounded-xl border border-[#DDE5DA] bg-[#F5F7F1] p-4 text-sm text-[#607D68] dark:border-[#506052] dark:bg-[#26332A] dark:text-[#B5C1B6]">
            Verifying your reset link...
          </p>
        ) : success ? (

          /* SUCCESS */
          <div className="mt-8 space-y-5">
            <p className="rounded-xl border border-[#C9DDC9] bg-[#EDF5EA] p-4 text-sm leading-6 text-[#405F46] dark:border-[#506B55] dark:bg-[#304637] dark:text-[#C6E2C9]">
              Your password has been updated successfully. You can now sign in
              using your new password.
            </p>

            <Link
              href="/login"
              className="block w-full rounded-xl bg-[#607D68] py-3.5 text-center font-bold text-white transition hover:bg-[#506D59] dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
            >
              Go to Login
            </Link>
          </div>

        ) : error ? (

          /* ERROR */
          <div className="mt-8 space-y-5">
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
            >
              {error}
            </p>

            <Link
              href="/forgot-password"
              className="block w-full rounded-xl bg-[#607D68] py-3.5 text-center font-bold text-white transition hover:bg-[#506D59] dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
            >
              Request New Reset Link
            </Link>
          </div>

        ) : (

          /* RESET FORM */
          <form onSubmit={handleReset} className="mt-8 space-y-5">

            {/* NEW PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#40594A] dark:text-[#D5E1D6]">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  minLength={8}
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-20`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#607D68] hover:text-[#40594A] dark:text-[#A8C5AC] dark:hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#40594A] dark:text-[#D5E1D6]">
                Confirm New Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  minLength={8}
                  required
                  autoComplete="new-password"
                  className={`${inputClass} pr-20`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#607D68] hover:text-[#40594A] dark:text-[#A8C5AC] dark:hover:text-white"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
              >
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#607D68] py-3.5 font-bold text-white shadow-lg shadow-[#607D68]/15 transition hover:-translate-y-0.5 hover:bg-[#506D59] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#91AE96] dark:text-[#202923] dark:hover:bg-[#A8C5AC]"
            >
              {loading ? "Updating Password..." : "Update Password"}
            </button>
          </form>
        )}

        {/* BACK TO LOGIN */}
        <div className="mt-7 border-t border-[#E1E7DE] pt-6 text-center dark:border-[#506052]">
          <Link
            href="/login"
            className="text-sm font-bold text-[#607D68] hover:underline dark:text-[#A8C5AC]"
          >
            ← Back to Login
          </Link>
        </div>
      </div>
    </main>
  );
}
