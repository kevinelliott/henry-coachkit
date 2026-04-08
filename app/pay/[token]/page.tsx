"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const PACKAGE_DATA: Record<string, { client: string; package: string; coach: string; price: number; sessions: number }> = {
  "demo-jordan-sarah": {
    client: "Sarah K.",
    package: "10 Personal Training Sessions",
    coach: "Jordan Miller",
    price: 400,
    sessions: 10,
  },
};

export default function PayPage({ params }: { params: { token: string } }) {
  const router = useRouter();
  const data = PACKAGE_DATA[params.token] ?? PACKAGE_DATA["demo-jordan-sarah"];

  const [showModal, setShowModal] = useState(false);
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("242");
  const [nameOnCard, setNameOnCard] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "processing" | "success">("idle");

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setState("processing");
    setTimeout(() => {
      setState("success");
      setTimeout(() => {
        router.push(`/track/${params.token}`);
      }, 1500);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Package card */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 mb-4">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-stone-900">CoachKit</div>
              <div className="text-stone-500 text-sm">Session Package</div>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-500">Package</span>
              <span className="font-semibold text-stone-800">{data.package}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Coach</span>
              <span className="font-semibold text-stone-800">{data.coach}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Client</span>
              <span className="font-semibold text-stone-800">{data.client}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Sessions included</span>
              <span className="font-semibold text-stone-800">{data.sessions}</span>
            </div>
            <div className="border-t border-stone-100 pt-3 flex justify-between">
              <span className="font-semibold text-stone-700">Total</span>
              <span className="text-2xl font-extrabold text-stone-900">
                ${data.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Pay button */}
        <button
          onClick={() => setShowModal(true)}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-2xl transition-colors text-lg shadow-lg"
        >
          Pay ${data.price.toFixed(2)}
        </button>

        <p className="text-center text-stone-400 text-xs mt-3 flex items-center justify-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Secured by Stripe — your payment info is encrypted
        </p>
      </div>

      {/* Stripe-like Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal header */}
            <div className="px-6 pt-6 pb-4 border-b border-stone-100">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span className="text-xs text-stone-400 font-medium">Secure payment</span>
                </div>
                {state === "idle" && (
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-stone-400 hover:text-stone-600"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="flex items-baseline justify-between mt-2">
                <span className="font-semibold text-stone-700 text-sm">CoachKit</span>
                <span className="text-2xl font-extrabold text-stone-900">${data.price.toFixed(2)}</span>
              </div>
              <div className="text-stone-500 text-xs mt-1">{data.package}</div>
            </div>

            {/* Success state */}
            {state === "success" ? (
              <div className="px-6 py-10 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-9 h-9 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Payment successful!</h3>
                <p className="text-stone-500 text-sm">You&apos;ll be redirected to your session tracker shortly...</p>
              </div>
            ) : (
              <form onSubmit={handlePay} className="px-6 py-5 space-y-4">
                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                {/* Card number */}
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                    Card number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-12"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <div className="w-5 h-3.5 bg-blue-700 rounded-sm opacity-80" />
                      <div className="w-5 h-3.5 bg-red-500 rounded-sm opacity-80" />
                    </div>
                  </div>
                </div>

                {/* Expiry + CVC */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      Expiry
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                      CVC
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="000"
                      maxLength={4}
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                    Name on card
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={nameOnCard}
                    onChange={(e) => setNameOnCard(e.target.value)}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                {/* Pay button */}
                <button
                  type="submit"
                  disabled={state === "processing"}
                  className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-80 text-white font-bold py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-base"
                >
                  {state === "processing" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Pay ${data.price.toFixed(2)}
                    </>
                  )}
                </button>

                <p className="text-center text-stone-400 text-xs flex items-center justify-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  256-bit SSL encryption · Powered by Stripe
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
