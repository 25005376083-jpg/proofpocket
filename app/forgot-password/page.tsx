
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "../lib/supabase";

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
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
      xmlns="http://www.w3.org/2000/svg"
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

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("proofpocket-theme");
    const isDark = savedTheme === "dark";

    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const nextTheme = !dark;

    setDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem(
      "proofpocket-theme",
      nextTheme ? "dark" : "light"
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#D5DED4] bg-white px-4 py-3 text-[#26352D] placeholder:text-[#89958B] outline-none transition focus:border-[#789681] focus:ring-2 focus:ring-[#E5EDE4] dark:border-[#506052] dark:bg-[#202C24] dark:text-[#E8EEE8] dark:placeholder:text-[#A0ADA1] dark:focus:border-[#91AE96] dark:focus:ring-[#435348]";

  async function handleReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) {
        setError(error.message);
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F5EF] px-4 py-10 transition-colors duration-300 dark:bg-[#202923]">
      <div className="relative w-full max-w-md rounded-3xl border border-[#E2E8DE] bg-white p-6 shadow-xl shadow-[#344B38]/10 sm:p-10 dark:border-[#435348] dark:bg-[#2D3931] dark:shadow-black/20">

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5D9] bg-[#F5F7F1] text-[#607D68] transition hover:bg-[#E9EFE6] dark:border-[#506052] dark:bg-[#35443A] dark:text-[#B8CFB9] dark:hover:bg-[#435348]"
        >
          <ThemeIcon dark={dark} />
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-[#607D68] dark:text-[#A8C5AC]"
        >
          ProofPocket<span className="text-[#26352D] dark:text-[#E8EEE8]">.</span>
        </Link>

        {/* Heading */}
        <div className="mt-9">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9EFE6] text-[#607D68] dark:bg-[#435348] dark:text-[#B8CFB9]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              <circle cx="12" cy="16" r="1" />
            </svg>
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest text-[#789681] dark:text-[#A8C5AC]">
            Account Recovery
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#26352D] dark:text-[#E8EEE8]">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#68766B] dark:text-[#B5C1B6]">
            Enter your registered email address. We will send you a password
            reset link.
          </p>
        </div>

        {/* Reset Form */}
        <form onSubmit={handleReset} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#34463A] dark:text-[#DCE6DC]">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>

          {/* Error Message */}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
            >
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p
              role="status"
              className="rounded-xl border border-[#C9DDC8] bg-[#F0F6ED] p-3 text-sm text-[#496B50] dark:border-[#506D55] dark:bg-[#35483A] dark:text-[#C5DFC6]"
            >
              If an account exists for this email, a password reset link will
              be sent. Please check your inbox and spam folder.
            </p>
          )}

          {/* Reset Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#607D68] py-3.5 font-extrabold text-white shadow-lg shadow-[#607D68]/20 transition hover:-translate-y-0.5 hover:bg-[#506D58] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#789681] dark:text-[#17241A] dark:hover:bg-[#91AE96]"
          >
            {loading ? "Sending Link..." : "Send Reset Link"}
          </button>
        </form>

        {/* Back to Home */}
        <div className="mt-7 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#607D68] transition hover:gap-3 hover:underline dark:text-[#A8C5AC]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>

            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
