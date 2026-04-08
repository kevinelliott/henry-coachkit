import Link from "next/link";

const features = [
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Sell Packages",
    desc: "Create session packages with custom pricing. Share a payment link — clients pay upfront via Stripe in seconds.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Track Sessions",
    desc: "One tap to mark a session used. Clients see a live tracker so everyone's always on the same page.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: "Auto-Renew Alerts",
    desc: "Get notified when a client is down to 2 sessions left. Never miss the moment to lock in another package.",
  },
];

const steps = [
  { num: "1", title: "Create a package", desc: "Name it, set session count, set your price." },
  { num: "2", title: "Share the pay link", desc: "Send /pay/[token] to your client — they pay via Stripe." },
  { num: "3", title: "Track every session", desc: "Mark sessions used from your dashboard in one tap." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-600 to-teal-500 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
              Now in early access — join 400+ coaches
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-balance">
              Stop losing track of session packages.{" "}
              <span className="text-teal-200">Get paid upfront.</span>
            </h1>
            <p className="text-lg md:text-xl text-teal-100 max-w-2xl mb-10 leading-relaxed">
              The simplest way to sell and track coaching packages. Create a package, share a payment link, and never chase a client for money again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 bg-white text-teal-700 font-bold px-8 py-4 rounded-xl hover:bg-teal-50 transition-colors text-lg shadow-lg"
              >
                Start Free
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg border border-white/30"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                See the Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-stone-500 text-sm font-medium">
            {["Personal Trainers", "Yoga Instructors", "Private Tutors", "Life Coaches", "Pilates Instructors"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Everything you need to run your coaching business
            </h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              No more spreadsheets. No more awkward payment chases. Just clean, simple package management.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{f.title}</h3>
                <p className="text-stone-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">How it works</h2>
            <p className="text-stone-500 text-lg">Up and running in under 5 minutes.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-5">
                  {s.num}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">{s.title}</h3>
                <p className="text-stone-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-20 md:py-28 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Simple, honest pricing</h2>
            <p className="text-stone-500 text-lg">Less than a single session. More than a spreadsheet.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 border border-stone-200 shadow-sm">
              <div className="text-stone-500 font-semibold uppercase text-sm tracking-wide mb-2">Solo</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl font-extrabold text-stone-900">$12</span>
                <span className="text-stone-400 text-lg">/mo</span>
              </div>
              <p className="text-stone-500 mb-6">Perfect for independent coaches and trainers.</p>
              <Link
                href="/signup"
                className="block w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl text-center transition-colors"
              >
                Start Free
              </Link>
            </div>
            <div className="bg-teal-600 rounded-2xl p-8 border border-teal-700 shadow-lg relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-teal-500 text-teal-100 text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>
              <div className="text-teal-200 font-semibold uppercase text-sm tracking-wide mb-2">Studio</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl font-extrabold text-white">$29</span>
                <span className="text-teal-300 text-lg">/mo</span>
              </div>
              <p className="text-teal-100 mb-6">For studios with multiple coaches on staff.</p>
              <Link
                href="/signup"
                className="block w-full bg-white hover:bg-teal-50 text-teal-700 font-semibold py-3 rounded-xl text-center transition-colors"
              >
                Start Free
              </Link>
            </div>
          </div>
          <div className="text-center mt-6">
            <Link href="/pricing" className="text-teal-600 hover:text-teal-700 font-medium underline underline-offset-2">
              See full pricing comparison →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Ready to get paid upfront?
          </h2>
          <p className="text-teal-200 text-xl mb-10">
            Join 400+ coaches already using CoachKit to manage packages and grow their income.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-700 font-bold px-10 py-4 rounded-xl hover:bg-teal-50 transition-colors text-lg shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-10 py-4 rounded-xl transition-colors text-lg border border-teal-500"
            >
              View Live Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-teal-600 rounded-md flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">CoachKit</span>
            </div>
            <nav className="flex gap-6 text-sm">
              <Link href="/demo" className="hover:text-teal-400 transition-colors">Demo</Link>
              <Link href="/pricing" className="hover:text-teal-400 transition-colors">Pricing</Link>
              <Link href="/signup" className="hover:text-teal-400 transition-colors">Sign Up</Link>
            </nav>
            <p className="text-sm text-stone-500">© 2026 CoachKit. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
