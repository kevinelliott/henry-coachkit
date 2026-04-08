import Link from "next/link";

const soloFeatures = [
  "1 coach account",
  "Unlimited clients",
  "Unlimited packages",
  "Stripe payment links",
  "Session tracking",
  "Renewal alerts",
  "Client portal (/track/...)",
  "Email notifications",
];

const studioFeatures = [
  "Up to 5 coach accounts",
  "Shared dashboard",
  "Team analytics",
  "Priority support",
  "White-label client links",
  "Custom domain",
  "Advanced reporting",
  "Everything in Solo",
];

const competitors = [
  {
    name: "CoachKit",
    price: "$12–29/mo",
    billing: true,
    tracking: true,
    alerts: true,
    note: "Built for session packages",
    highlight: true,
  },
  {
    name: "Mindbody",
    price: "$129/mo",
    billing: true,
    tracking: true,
    alerts: false,
    note: "Complex, built for gyms",
    highlight: false,
  },
  {
    name: "TrueCoach",
    price: "$19/mo",
    billing: false,
    tracking: true,
    alerts: false,
    note: "Training only, no billing",
    highlight: false,
  },
  {
    name: "Square / Stripe",
    price: "$0 + fees",
    billing: true,
    tracking: false,
    alerts: false,
    note: "Payments only, no tracking",
    highlight: false,
  },
];

function Check({ yes }: { yes: boolean }) {
  if (yes) {
    return (
      <svg className="w-5 h-5 text-teal-600 mx-auto" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 text-stone-300 mx-auto" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-white border-b border-stone-200 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-sm font-medium px-4 py-1.5 rounded-full mb-5">
            Simple pricing · No hidden fees
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4 tracking-tight">
            Pricing that fits any coaching business
          </h1>
          <p className="text-stone-500 text-xl max-w-2xl mx-auto">
            Less than a single session. Cancel any time.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Solo */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-stone-100">
                <div className="text-stone-500 font-semibold uppercase text-sm tracking-wide mb-2">Solo</div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-6xl font-extrabold text-stone-900">$12</span>
                  <span className="text-stone-400 text-xl">/mo</span>
                </div>
                <p className="text-stone-500 mb-6">
                  Perfect for independent coaches, personal trainers, and tutors.
                </p>
                <Link
                  href="/signup"
                  className="block w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-center transition-colors"
                >
                  Start Free — No Credit Card
                </Link>
              </div>
              <div className="p-8">
                <p className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-4">Everything included:</p>
                <ul className="space-y-3">
                  {soloFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-stone-700 text-sm">
                      <svg className="w-4 h-4 text-teal-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Studio */}
            <div className="bg-teal-600 rounded-2xl border border-teal-700 shadow-xl overflow-hidden relative">
              <div className="absolute top-5 right-5 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <div className="p-8 border-b border-teal-700/50">
                <div className="text-teal-200 font-semibold uppercase text-sm tracking-wide mb-2">Studio</div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-6xl font-extrabold text-white">$29</span>
                  <span className="text-teal-300 text-xl">/mo</span>
                </div>
                <p className="text-teal-100 mb-6">
                  For yoga studios, gyms, and businesses with multiple coaches on staff.
                </p>
                <Link
                  href="/signup"
                  className="block w-full bg-white hover:bg-teal-50 text-teal-700 font-bold py-3.5 rounded-xl text-center transition-colors"
                >
                  Start Free — No Credit Card
                </Link>
              </div>
              <div className="p-8">
                <p className="text-sm font-semibold text-teal-300 uppercase tracking-wide mb-4">Everything in Solo, plus:</p>
                <ul className="space-y-3">
                  {studioFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-teal-100 text-sm">
                      <svg className="w-4 h-4 text-teal-300 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-3">
              How we compare
            </h2>
            <p className="text-stone-500 text-lg">
              Other tools make you choose between billing and tracking. CoachKit does both.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="text-left px-6 py-4 font-semibold text-stone-600">Tool</th>
                  <th className="text-center px-4 py-4 font-semibold text-stone-600">Price</th>
                  <th className="text-center px-4 py-4 font-semibold text-stone-600">Package Billing</th>
                  <th className="text-center px-4 py-4 font-semibold text-stone-600">Session Tracking</th>
                  <th className="text-center px-4 py-4 font-semibold text-stone-600">Renewal Alerts</th>
                  <th className="text-left px-4 py-4 font-semibold text-stone-600 hidden lg:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((c) => (
                  <tr
                    key={c.name}
                    className={`border-b border-stone-100 last:border-0 ${c.highlight ? "bg-teal-50" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {c.highlight && <div className="w-2 h-2 bg-teal-500 rounded-full" />}
                        <span className={`font-semibold ${c.highlight ? "text-teal-700" : "text-stone-700"}`}>
                          {c.name}
                        </span>
                        {c.highlight && (
                          <span className="bg-teal-100 text-teal-700 text-xs font-bold px-2 py-0.5 rounded-full">YOU</span>
                        )}
                      </div>
                    </td>
                    <td className={`text-center px-4 py-4 font-semibold ${c.highlight ? "text-teal-700" : "text-stone-600"}`}>
                      {c.price}
                    </td>
                    <td className="text-center px-4 py-4"><Check yes={c.billing} /></td>
                    <td className="text-center px-4 py-4"><Check yes={c.tracking} /></td>
                    <td className="text-center px-4 py-4"><Check yes={c.alerts} /></td>
                    <td className="px-4 py-4 text-stone-500 hidden lg:table-cell text-xs">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-900 text-center mb-10">Frequently asked questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "Is there a free trial?",
                a: "Yes! Start with a 14-day free trial — no credit card required. If you love it, stay. If not, cancel with one click.",
              },
              {
                q: "What payment methods can my clients use?",
                a: "Clients can pay with any major credit or debit card via Stripe. Apple Pay and Google Pay coming soon.",
              },
              {
                q: "Do I need a Stripe account?",
                a: "Yes. You'll connect your existing Stripe account (or create one free) to receive payouts directly to your bank.",
              },
              {
                q: "Can I customize the payment page for my brand?",
                a: "The Studio plan includes white-label client links and custom domain support. The Solo plan uses the CoachKit branding.",
              },
              {
                q: "How does session tracking work?",
                a: "You mark sessions used from your dashboard. Clients get a /track/ link where they can see their remaining sessions in real time.",
              },
            ].map((faq) => (
              <div key={faq.q} className="bg-white rounded-2xl border border-stone-200 p-6">
                <h3 className="font-bold text-stone-900 mb-2">{faq.q}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-5">
            Ready to get started?
          </h2>
          <p className="text-teal-200 text-lg mb-8">
            14-day free trial. No credit card. Cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center bg-white text-teal-700 font-bold px-10 py-4 rounded-xl hover:bg-teal-50 transition-colors text-lg shadow-lg"
            >
              Start Free Trial
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-500 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg border border-teal-500"
            >
              See the Demo First
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
