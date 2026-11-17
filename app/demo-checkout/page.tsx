
"use client";

import Link from "next/link";
import { useState } from "react";

type PaymentMethod = "easypaisa" | "jazzcash";

export default function DemoCheckoutPage() {
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("easypaisa");

  const [status, setStatus] = useState<
    "idle" | "success" | "failed"
  >("idle");

  const [processing, setProcessing] = useState(false);

  function handleDemoPayment() {
    setProcessing(true);
    setStatus("idle");

    // Simulated payment only. No real transaction occurs.
    window.setTimeout(() => {
      setProcessing(false);
      setStatus("success");
    }, 1200);
  }

  const buttonText =
    paymentMethod === "easypaisa" ? "Easypaisa" : "JazzCash";

  return (
    <main className="min-h-screen bg-[#F5F5EF] px-4 py-10 text-[#26352D] dark:bg-[#202923] dark:text-[#E8EEE8] sm:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="text-2xl font-extrabold tracking-tight text-[#405B48] dark:text-[#A8C5AC]"
          >
            ProofPocket<span className="text-[#789681]">.</span>
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-[#DDE5DB] bg-white px-4 py-2 text-sm font-bold text-[#405B48] transition hover:bg-[#E9EFE6] dark:border-[#435348] dark:bg-[#2D3931] dark:text-[#C5D8C7] dark:hover:bg-[#3A4A3D]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Heading */}
        <section className="mt-12 text-center">
          <span className="rounded-full bg-[#E9EFE6] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#526D59] dark:bg-[#3A4A3D] dark:text-[#C5D8C7]">
            Demo Checkout
          </span>

          <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
            Complete Your Upgrade
          </h1>

          <p className="mt-3 text-sm text-[#68766B] dark:text-[#B5C1B6]">
            Experience the ProofPocket Pro subscription checkout.
          </p>
        </section>

        {/* Demo Notice */}
        <div className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
          <strong>Demo Mode:</strong> This is a simulated payment
          for testing and presentation. No real money will be
          transferred or collected.
        </div>

        {/* Order Summary */}
        <section className="mt-8 rounded-3xl border border-[#DDE5DB] bg-white p-6 shadow-xl shadow-[#405B48]/5 dark:border-[#435348] dark:bg-[#2D3931] sm:p-8">
          <h2 className="text-xl font-extrabold">
            Order Summary
          </h2>

          <div className="mt-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-lg font-bold">ProofPocket Pro</p>
              <p className="mt-1 text-sm text-[#68766B] dark:text-[#B5C1B6]">
                Unlimited product organization
              </p>
            </div>

            <span className="rounded-xl bg-[#E9EFE6] px-3 py-2 text-sm font-bold text-[#526D59] dark:bg-[#3A4A3D] dark:text-[#C5D8C7]">
              PRO
            </span>
          </div>

          <div className="my-6 border-t border-[#DDE5DB] dark:border-[#435348]" />

          <div className="flex items-center justify-between">
            <span className="text-sm text-[#68766B] dark:text-[#B5C1B6]">
              Subscription
            </span>
            <span className="font-semibold">Monthly</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-[#68766B] dark:text-[#B5C1B6]">
              Plan Price
            </span>
            <span className="font-semibold">Rs. 499</span>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#DDE5DB] pt-5 dark:border-[#435348]">
            <span className="font-bold">Total</span>
            <span className="text-3xl font-extrabold text-[#607D68] dark:text-[#A8C5AC]">
              Rs. 499
            </span>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="mt-8 rounded-3xl border border-[#DDE5DB] bg-white p-6 shadow-xl shadow-[#405B48]/5 dark:border-[#435348] dark:bg-[#2D3931] sm:p-8">
          <h2 className="text-xl font-extrabold">
            Select Payment Method
          </h2>

          <p className="mt-2 text-sm text-[#68766B] dark:text-[#B5C1B6]">
            Choose a simulated payment option.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {/* Easypaisa */}
            <button
              type="button"
              onClick={() => {
                setPaymentMethod("easypaisa");
                setStatus("idle");
              }}
              className={`rounded-2xl border-2 p-5 text-left transition ${
                paymentMethod === "easypaisa"
                  ? "border-[#789681] bg-[#E9EFE6] dark:border-[#91AE96] dark:bg-[#3A4A3D]"
                  : "border-[#DDE5DB] bg-white hover:bg-[#F5F5EF] dark:border-[#435348] dark:bg-[#26332B] dark:hover:bg-[#354238]"
              }`}
            >
              <span className="text-2xl">📱</span>
              <p className="mt-3 font-extrabold">Easypaisa</p>
              <p className="mt-1 text-xs text-[#68766B] dark:text-[#B5C1B6]">
                Demo option only
              </p>

              {paymentMethod === "easypaisa" && (
                <p className="mt-3 text-xs font-bold text-[#526D59] dark:text-[#A8C5AC]">
                  ✓ Selected
                </p>
              )}
            </button>

            {/* JazzCash */}
            <button
              type="button"
              onClick={() => {
                setPaymentMethod("jazzcash");
                setStatus("idle");
              }}
              className={`rounded-2xl border-2 p-5 text-left transition ${
                paymentMethod === "jazzcash"
                  ? "border-[#789681] bg-[#E9EFE6] dark:border-[#91AE96] dark:bg-[#3A4A3D]"
                  : "border-[#DDE5DB] bg-white hover:bg-[#F5F5EF] dark:border-[#435348] dark:bg-[#26332B] dark:hover:bg-[#354238]"
              }`}
            >
              <span className="text-2xl">💳</span>
              <p className="mt-3 font-extrabold">JazzCash</p>
              <p className="mt-1 text-xs text-[#68766B] dark:text-[#B5C1B6]">
                Demo option only
              </p>

              {paymentMethod === "jazzcash" && (
                <p className="mt-3 text-xs font-bold text-[#526D59] dark:text-[#A8C5AC]">
                  ✓ Selected
                </p>
              )}
            </button>
          </div>

          {/* Payment Button */}
          <button
            type="button"
            onClick={handleDemoPayment}
            disabled={processing || status === "success"}
            className="mt-8 w-full rounded-xl bg-[#607D68] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#405B48]/15 transition hover:bg-[#526D59] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#789681] dark:text-[#202923] dark:hover:bg-[#91AE96]"
          >
            {processing
              ? "Processing Demo Payment..."
              : status === "success"
                ? "Demo Payment Completed"
                : `Simulate ${buttonText} Payment`}
          </button>

          {/* Payment Result */}
          {status === "success" && (
            <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-center dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <div className="text-3xl text-emerald-700 dark:text-emerald-400">
                ✓
              </div>

              <h3 className="mt-2 font-extrabold text-emerald-700 dark:text-emerald-400">
                Demo Payment Successful!
              </h3>

              <p className="mt-2 text-sm text-emerald-700 dark:text-emerald-300">
                This was a simulated transaction. No real payment
                was processed and no Pro subscription was activated.
              </p>

              <Link
                href="/dashboard"
                className="mt-5 inline-flex rounded-xl bg-[#607D68] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#526D59] dark:bg-[#789681] dark:text-[#202923] dark:hover:bg-[#91AE96]"
              >
                Return to Dashboard
              </Link>
            </div>
          )}

          <p className="mt-5 text-center text-xs text-[#829087] dark:text-[#9BAA9E]">
            🔒 Demo environment — no financial details required.
          </p>
        </section>

        <footer className="mt-10 text-center text-xs text-[#829087] dark:text-[#9BAA9E]">
          © 2026 ProofPocket. Your purchases, your protection.
        </footer>
      </div>
    </main>
  );
}
