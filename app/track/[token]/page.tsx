"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const LS_KEY = "coachkit-demo-sessions";

const PACKAGE_DATA: Record<string, { client: string; package: string; coach: string; coachEmail: string; total: number; sessionKey: string }> = {
  "demo-jordan-sarah": {
    client: "Sarah K.",
    package: "10 Personal Training Sessions",
    coach: "Jordan Miller",
    coachEmail: "jordan@example.com",
    total: 10,
    sessionKey: "sarah",
  },
};

const MOCK_SESSION_DATES = [
  { label: "Session 7", date: "Apr 5, 2026" },
  { label: "Session 6", date: "Apr 2, 2026" },
  { label: "Session 5", date: "Mar 29, 2026" },
  { label: "Session 4", date: "Mar 26, 2026" },
  { label: "Session 3", date: "Mar 22, 2026" },
  { label: "Session 2", date: "Mar 18, 2026" },
  { label: "Session 1", date: "Mar 14, 2026" },
];

export default function TrackPage({ params }: { params: { token: string } }) {
  const data = PACKAGE_DATA[params.token] ?? PACKAGE_DATA["demo-jordan-sarah"];
  const [used, setUsed] = useState(7);
  const [renewalSent, setRenewalSent] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (typeof parsed[data.sessionKey] === "number") {
          setUsed(parsed[data.sessionKey]);
        }
      }
    } catch {}
  }, [data.sessionKey]);

  const remaining = Math.max(0, data.total - used);
  const pct = Math.round((used / data.total) * 100);
  const sessionDates = MOCK_SESSION_DATES.slice(0, used);

  return (
    <main className="min-h-screen bg-stone-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header card */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {data.client[0]}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-stone-900">Hi, {data.client}</h1>
              <p className="text-stone-500 text-sm">with {data.coach}</p>
            </div>
          </div>
          <div className="bg-stone-50 rounded-xl p-3">
            <p className="text-stone-600 font-medium text-sm">{data.package}</p>
          </div>
        </div>

        {/* Sessions card */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 mb-4">
          <h2 className="text-stone-500 font-medium text-sm uppercase tracking-wide mb-4">Your Sessions</h2>

          <div className="flex items-baseline gap-3 mb-6">
            <span className={`text-7xl font-extrabold tabular-nums ${remaining === 0 ? "text-red-500" : remaining <= 2 ? "text-yellow-500" : "text-teal-600"}`}>
              {remaining}
            </span>
            <div>
              <div className="text-stone-600 font-semibold text-lg leading-none mb-1">sessions remaining</div>
              <div className="text-stone-400 text-sm">{used} of {data.total} used</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-2">
            <div className="flex justify-between text-xs text-stone-400 mb-2">
              <span>0</span>
              <span>{data.total} sessions</span>
            </div>
            <div className="h-4 bg-stone-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  remaining === 0 ? "bg-red-400" : remaining <= 2 ? "bg-yellow-400" : "bg-teal-500"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="text-center text-stone-500 text-xs mt-2 font-medium">{pct}% used</div>
          </div>
        </div>

        {/* Renewal CTA (if 0 remaining) */}
        {remaining === 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-4">
            <h3 className="text-red-800 font-bold text-lg mb-2">
              You&apos;ve used all your sessions!
            </h3>
            <p className="text-red-600 text-sm mb-4">
              Ask {data.coach} about renewing your package to keep the momentum going.
            </p>
            {!renewalSent ? (
              <button
                onClick={() => setRenewalSent(true)}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                Request Renewal
              </button>
            ) : (
              <div className="flex items-center gap-2 text-green-700 font-semibold text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Renewal request sent to {data.coach}!
              </div>
            )}
          </div>
        )}

        {/* Low sessions warning */}
        {remaining > 0 && remaining <= 2 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 mb-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="text-yellow-800 font-semibold text-sm">Only {remaining} session{remaining === 1 ? "" : "s"} left</p>
                <p className="text-yellow-700 text-xs mt-1">Talk to {data.coach} about renewing before you run out.</p>
              </div>
            </div>
          </div>
        )}

        {/* Session history */}
        {sessionDates.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 mb-4">
            <h2 className="text-stone-500 font-medium text-sm uppercase tracking-wide mb-4">Session History</h2>
            <div className="space-y-2">
              {sessionDates.reverse().map((s) => (
                <div key={s.label} className="flex items-center justify-between py-2 border-b border-stone-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-teal-50 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-stone-700 font-medium text-sm">{s.label}</span>
                  </div>
                  <span className="text-stone-400 text-xs">{s.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5">
          <p className="text-stone-500 text-sm mb-3">Questions about your sessions?</p>
          <a
            href={`mailto:${data.coachEmail}`}
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contact {data.coach}
          </a>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-stone-400 hover:text-teal-600 text-xs transition-colors">
            Powered by CoachKit
          </Link>
        </div>
      </div>
    </main>
  );
}
