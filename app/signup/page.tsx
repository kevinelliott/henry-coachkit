"use client";

import { useState } from "react";

const COACH_TYPES = [
  { value: "personal_trainer", label: "Personal Trainer" },
  { value: "yoga_instructor", label: "Yoga Instructor" },
  { value: "pilates_instructor", label: "Pilates Instructor" },
  { value: "tutor", label: "Tutor" },
  { value: "life_coach", label: "Life Coach" },
  { value: "other", label: "Other" },
];

const CONFETTI_COLORS = ["#0d9488", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  color: string;
  size: number;
}

function ConfettiPieces({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute confetti-piece"
          style={{
            left: `${p.x}%`,
            top: "-20px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [coachType, setCoachType] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const launchConfetti = () => {
    const pieces: ConfettiPiece[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.8,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: Math.floor(Math.random() * 10) + 6,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, coach_type: coachType }),
      });

      if (!res.ok) throw new Error("Request failed");

      // Fallback: also store in localStorage
      try {
        const existing = JSON.parse(localStorage.getItem("coachkit-waitlist") || "[]");
        existing.push({ name, email, coach_type: coachType, created_at: new Date().toISOString() });
        localStorage.setItem("coachkit-waitlist", JSON.stringify(existing));
      } catch {}

      setSuccess(true);
      launchConfetti();
    } catch {
      // Still show success (store locally)
      try {
        const existing = JSON.parse(localStorage.getItem("coachkit-waitlist") || "[]");
        existing.push({ name, email, coach_type: coachType, created_at: new Date().toISOString() });
        localStorage.setItem("coachkit-waitlist", JSON.stringify(existing));
      } catch {}
      setSuccess(true);
      launchConfetti();
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center py-16 px-4">
      <ConfettiPieces pieces={confetti} />

      <div className="w-full max-w-md">
        {/* Social proof */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {["ST", "AM", "JL", "RK", "BP"].map((initials, i) => (
              <div
                key={initials}
                className="w-9 h-9 rounded-full bg-teal-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm"
                style={{ marginLeft: i > 0 ? "-10px" : 0 }}
              >
                {initials}
              </div>
            ))}
          </div>
          <p className="text-stone-700 font-semibold">Join 400+ coaches on the waitlist</p>
          <p className="text-stone-500 text-sm mt-1">Personal trainers, yoga instructors, and coaches are signing up daily.</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 px-8 py-7 text-center">
            <h1 className="text-2xl font-extrabold text-white mb-1">
              Get early access to CoachKit
            </h1>
            <p className="text-teal-200 text-sm">
              Be among the first to get paid upfront, every time.
            </p>
          </div>

          {!success ? (
            <form onSubmit={handleSubmit} className="px-8 py-7 space-y-5">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  First Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jordan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-stone-300 rounded-xl px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  I&apos;m a...
                </label>
                <select
                  required
                  value={coachType}
                  onChange={(e) => setCoachType(e.target.value)}
                  className="w-full border border-stone-300 rounded-xl px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
                >
                  <option value="" disabled>Select your role...</option>
                  {COACH_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-xl border border-red-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-70 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-lg"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Joining...
                  </>
                ) : (
                  "Join Waitlist"
                )}
              </button>

              <p className="text-center text-stone-400 text-xs">
                No spam, ever. We&apos;ll only email you when CoachKit is ready for you.
              </p>
            </form>
          ) : (
            <div className="px-8 py-10 text-center">
              <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-extrabold text-stone-900 mb-2">
                You&apos;re on the list!
              </h2>
              <p className="text-stone-500 mb-1">
                Welcome, {name}! We&apos;ll be in touch soon.
              </p>
              <p className="text-stone-400 text-sm mb-8">
                We&apos;re onboarding coaches in waves — you&apos;re in the queue.
              </p>
              <a
                href="/demo"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Explore the Demo
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          )}
        </div>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-6 mt-6 text-stone-400 text-xs">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure & private
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            No credit card needed
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Cancel anytime
          </span>
        </div>
      </div>
    </main>
  );
}
