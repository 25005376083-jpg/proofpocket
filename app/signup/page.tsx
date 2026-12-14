
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase";

export default function SignupPage() {
  const supabase = createClient();
  const router = useRouter();

  const [darkMode, setDarkMode] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      if (data.user && !data.session) {
        setSuccess(
          "Account created successfully! Please check your email and confirm your account."
        );
        return;
      }

      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = darkMode
    ? "bg-[#29362e] border-[#526459] text-[#e5ece6] placeholder:text-[#9eaea2]"
    : "bg-white border-[#d1ddd3] text-[#26342a] placeholder:text-[#89958b]";

  const labelClass = darkMode
    ? "text-[#dce5dd]"
    : "text-[#34463a]";

  return (
    <main
      className={`min-h-screen flex items-center justify-center px-5 py-10 transition-colors duration-300 ${
        darkMode ? "bg-[#1e2c25]" : "bg-[#f1f5f0]"
      }`}
    >
      <div
        className={`relative w-full max-w-md rounded-2xl border px-8 py-9 shadow-xl transition-colors duration-300 ${
          darkMode
            ? "bg-[#2b3930] border-[#405448]"
            : "bg-white border-[#dce5dc]"
        }`}
      >
        {/* Theme Toggle */}

        <button
          type="button"
          disabled={loading}
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          title={darkMode ? "Light Mode" : "Dark Mode"}
          className={`absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border transition disabled:opacity-40 disabled:cursor-not-allowed ${
            darkMode
              ? "border-[#526459] bg-[#34443a] text-[#c6ddcb] hover:bg-[#405448]"
              : "border-[#d6e1d7] bg-[#edf3ee] text-[#3d6047] hover:bg-[#dfeae1]"
          }`}
        >
          {darkMode ? (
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
              <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M6.35 17.65l-1.42 1.42M19.07 4.93l-1.42 1.42" />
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
          )}
        </button>

        {/* Header */}

        <div className="text-center mb-8 pt-3">
          <Link
            href="/"
            className="text-3xl font-bold text-[#9fbea6]"
          >
            ProofPocket
          </Link>

          <h1
            className={`text-2xl font-bold mt-5 ${
              darkMode ? "text-[#e2e9e3]" : "text-[#26342a]"
            }`}
          >
            Create Account
          </h1>

          <p
            className={`text-sm mt-2 ${
              darkMode ? "text-[#aebbb1]" : "text-[#738176]"
            }`}
          >
            Create your account and manage your warranties.
          </p>
        </div>

        {/* Error Message */}

        {error && (
          <div className="mb-5 rounded-lg border border-red-800 bg-red-950/30 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Success Message */}

        {success && (
          <div
            className={`mb-5 rounded-lg border p-4 text-sm ${
              darkMode
                ? "border-[#526e5a] bg-[#34483a] text-[#c5ddca]"
                : "border-[#b9d4bf] bg-[#edf7ef] text-[#345b3e]"
            }`}
          >
            {success}

            <p className="mt-3">
              After verification,{" "}
              <Link
                href="/login"
                className="font-bold underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-5">

          {/* Full Name */}

          <div>
            <label className={`block text-sm font-semibold mb-2 ${labelClass}`}>
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
              autoComplete="name"
              disabled={loading}
              className={`w-full rounded-xl border px-4 py-4 outline-none transition focus:border-[#9fbea6] focus:ring-1 focus:ring-[#9fbea6] disabled:opacity-50 disabled:cursor-not-allowed ${inputClass}`}
            />
          </div>

          {/* Email */}

          <div>
            <label className={`block text-sm font-semibold mb-2 ${labelClass}`}>
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="email"
              disabled={loading}
              className={`w-full rounded-xl border px-4 py-4 outline-none transition focus:border-[#9fbea6] focus:ring-1 focus:ring-[#9fbea6] disabled:opacity-50 disabled:cursor-not-allowed ${inputClass}`}
            />
          </div>

          {/* Password */}

          <div>
            <label className={`block text-sm font-semibold mb-2 ${labelClass}`}>
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
                minLength={6}
                autoComplete="new-password"
                disabled={loading}
                className={`w-full rounded-xl border px-4 py-4 pr-20 outline-none transition focus:border-[#9fbea6] focus:ring-1 focus:ring-[#9fbea6] disabled:opacity-50 disabled:cursor-not-allowed ${inputClass}`}
              />

              <button
                type="button"
                disabled={loading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#9fbea6] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}

          <div>
            <label className={`block text-sm font-semibold mb-2 ${labelClass}`}>
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                minLength={6}
                autoComplete="new-password"
                disabled={loading}
                className={`w-full rounded-xl border px-4 py-4 pr-20 outline-none transition focus:border-[#9fbea6] focus:ring-1 focus:ring-[#9fbea6] disabled:opacity-50 disabled:cursor-not-allowed ${inputClass}`}
              />

              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#9fbea6] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Create Account Button */}

          <button
            type="submit"
            disabled={loading || !!success}
            className="w-full rounded-xl bg-[#9fbea6] hover:bg-[#b0cbb6] disabled:opacity-60 disabled:cursor-not-allowed py-4 font-extrabold text-[#26342a] transition duration-200 shadow-lg shadow-[#17221a]/30"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    opacity="0.25"
                  />
                  <path
                    d="M22 12a10 10 0 0 0-10-10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                </svg>
                Processing...
              </span>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Sign In */}

        <p
          className={`text-center text-sm mt-7 ${
            darkMode ? "text-[#b4c0b6]" : "text-[#738176]"
          }`}
        >
          Already have an account?{" "}
          <Link
            href="/login"
            className={`font-extrabold hover:underline ${
              darkMode ? "text-[#d0dfd3]" : "text-[#42694b]"
            }`}
          >
            Sign In
          </Link>
        </p>

        {/* Back to Home */}

        <div
          className={`border-t mt-7 pt-6 text-center ${
            darkMode ? "border-[#526459]" : "border-[#d6e1d7]"
          }`}
        >
          <Link
            href="/"
            className={`inline-flex items-center justify-center gap-2 text-sm transition hover:gap-3 ${
              darkMode
                ? "text-[#b4c0b6] hover:text-white"
                : "text-[#738176] hover:text-[#26342a]"
            }`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>

            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
