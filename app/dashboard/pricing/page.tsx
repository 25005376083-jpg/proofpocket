
import Link from "next/link";

const WHATSAPP_NUMBER = "923221881558";

const whatsappMessage = encodeURIComponent(
  "Hello! I want to purchase the ProofPocket Pro subscription for Rs. 499/month. Please share the payment details."
);

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

const freeFeatures = [
  "Up to 10 saved products",
  "Digital receipt storage",
  "Warranty tracking",
  "Expiry monitoring",
  "Product search and filters",
  "Light and Dark Mode",
];

const proFeatures = [
  "Unlimited products (fair-use policy)",
  "Digital receipt storage",
  "Advanced warranty tracking",
  "Expiry monitoring",
  "All product management features",
  "Priority support",
  "Future premium features",
];

export default function PricingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F5F5EF] px-4 py-10 text-[#26352D] dark:bg-[#202923] dark:text-[#E8EEE8] sm:px-6 sm:py-14">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#789681]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-64 h-96 w-96 rounded-full bg-[#A8BBA3]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="text-2xl font-extrabold tracking-tight text-[#405B48] dark:text-[#A8C5AC]"
          >
            ProofPocket<span className="text-[#789681]">.</span>
          </Link>

          <Link
            href="/dashboard"
            className="rounded-xl border border-[#DDE5DB] bg-white px-4 py-2.5 text-sm font-bold text-[#405B48] transition hover:bg-[#E9EFE6] dark:border-[#435348] dark:bg-[#2D3931] dark:text-[#C5D8C7] dark:hover:bg-[#3A4A3D]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Heading */}
        <section className="mx-auto mt-14 max-w-2xl text-center sm:mt-20">
          <span className="rounded-full border border-[#DDE5DB] bg-[#E9EFE6] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#526D59] dark:border-[#506052] dark:bg-[#3A4A3D] dark:text-[#C5D8C7]">
            Simple & Flexible Pricing
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Choose Your{" "}
            <span className="text-[#607D68] dark:text-[#A8C5AC]">
              Protection Plan
            </span>
          </h1>

          <p className="mt-5 text-sm leading-7 text-[#68766B] dark:text-[#B5C1B6] sm:text-base">
            Start for free and keep your purchases organized.
            Upgrade when you need more space.
          </p>
        </section>

        {/* Pricing Cards */}
        <section className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2 md:gap-8">

          {/* Free Plan */}
          <div className="group rounded-3xl border border-[#DDE5DB] bg-white p-6 shadow-xl shadow-[#405B48]/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-[#435348] dark:bg-[#2D3931] sm:p-8">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#607D68] dark:text-[#A8C5AC]">
                  STARTER PLAN
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">
                  Free
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFE6] text-2xl dark:bg-[#3A4A3D]">
                🌱
              </div>
            </div>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-5xl font-extrabold">
                Rs. 0
              </span>
              <span className="pb-2 text-sm text-[#829087] dark:text-[#9BAA9E]">
                / forever
              </span>
            </div>

            <p className="mt-4 text-sm text-[#68766B] dark:text-[#B5C1B6]">
              Everything you need to get started.
            </p>

            <Link
              href="/dashboard"
              className="mt-7 flex w-full items-center justify-center rounded-xl border-2 border-[#789681] px-5 py-3.5 text-sm font-extrabold text-[#526D59] transition hover:bg-[#E9EFE6] dark:border-[#91AE96] dark:text-[#C5D8C7] dark:hover:bg-[#3A4A3D]"
            >
              Current Starter Option
            </Link>

            <div className="mt-8 space-y-4">
              {freeFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ✓
                  </span>
                  <span className="text-[#526158] dark:text-[#D0DAD1]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Plan */}
          <div className="relative rounded-3xl border-2 border-[#789681] bg-white p-6 shadow-2xl shadow-[#405B48]/10 transition duration-300 hover:-translate-y-2 dark:border-[#91AE96] dark:bg-[#2D3931] sm:p-8">

            <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#607D68] px-5 py-2 text-xs font-extrabold text-white shadow-lg dark:bg-[#91AE96] dark:text-[#202923]">
              ⭐ PREMIUM PLAN
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#607D68] dark:text-[#A8C5AC]">
                  FOR POWER USERS
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">
                  Pro
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9EFE6] text-2xl dark:bg-[#3A4A3D]">
                🚀
              </div>
            </div>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-5xl font-extrabold">
                Rs. 499
              </span>
              <span className="pb-2 text-sm text-[#829087] dark:text-[#9BAA9E]">
                / month
              </span>
            </div>

            <p className="mt-4 text-sm text-[#68766B] dark:text-[#B5C1B6]">
              More room and flexibility for your purchases.
            </p>

            {/* WhatsApp Subscription Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#607D68] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#526D59] hover:shadow-[#405B48]/20 dark:bg-[#789681] dark:text-[#202923] dark:hover:bg-[#91AE96]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.47 0 .1 5.37.1 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.63a11.94 11.94 0 0 0 5.87 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.53-8.42ZM12.08 21.84h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.68.97.98-3.59-.23-.37a9.88 9.88 0 0 1-1.52-5.29c0-5.48 4.47-9.95 9.96-9.95a9.9 9.9 0 0 1 7.04 2.92 9.9 9.9 0 0 1 2.91 7.04c0 5.49-4.47 9.96-9.95 9.96Zm5.46-7.45c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.09 4.48.71.3 1.27.49 1.7.62.71.22 1.36.19 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
              </svg>

              Buy Pro via WhatsApp
            </a>

            <p className="mt-3 text-center text-xs text-[#68766B] dark:text-[#B5C1B6]">
              Contact us directly to purchase your subscription.
            </p>

            <div className="mt-8 space-y-4">
              {proFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    ✓
                  </span>
                  <span className="text-[#526158] dark:text-[#D0DAD1]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-[#DDE5DB] bg-white p-5 text-center dark:border-[#435348] dark:bg-[#2D3931]">
          <p className="text-sm font-bold">
            🔒 Your purchases stay organized.
          </p>

          <p className="mt-2 text-xs leading-6 text-[#68766B] dark:text-[#B5C1B6]">
            Contact us through WhatsApp for Pro subscription
            details. Pro access is provided manually after
            payment verification.
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-[#DDE5DB] pt-6 text-center text-xs text-[#829087] dark:border-[#435348] dark:text-[#9BAA9E]">
          © 2026 ProofPocket. Your purchases, your protection.
        </footer>

      </div>
    </main>
  );
}
