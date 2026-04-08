"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface Client {
  id: string;
  name: string;
  package: string;
  total: number;
  defaultUsed: number;
}

const INITIAL_CLIENTS: Client[] = [
  { id: "sarah", name: "Sarah K.", package: "Personal Training", total: 10, defaultUsed: 7 },
  { id: "mike",  name: "Mike P.",  package: "Personal Training", total: 5,  defaultUsed: 5 },
  { id: "alex",  name: "Alex T.",  package: "Yoga Flow",         total: 8,  defaultUsed: 2 },
  { id: "jamie", name: "Jamie L.", package: "HIIT Training",     total: 10, defaultUsed: 8 },
];

const LS_KEY = "coachkit-demo-sessions";

function getStatus(remaining: number) {
  if (remaining === 0) return { label: "Renew Now",    color: "bg-red-100 text-red-700 border-red-200",     bar: "bg-red-400",    ring: "border-red-200 bg-red-50" };
  if (remaining <= 2)  return { label: "Renewal Due",  color: "bg-yellow-100 text-yellow-700 border-yellow-200", bar: "bg-yellow-400", ring: "border-yellow-200 bg-yellow-50" };
  return                      { label: "Active",       color: "bg-green-100 text-green-700 border-green-200",  bar: "bg-teal-500",   ring: "border-stone-200 bg-white" };
}

interface Toast {
  id: number;
  message: string;
}

interface NewPackageForm {
  clientName: string;
  packageName: string;
  sessions: string;
  price: string;
}

export default function DemoPage() {
  const [sessions, setSessions] = useState<Record<string, number>>({});
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<NewPackageForm>({ clientName: "", packageName: "", sessions: "", price: "" });
  const [createdLink, setCreatedLink] = useState<string | null>(null);
  const [toastCounter, setToastCounter] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) {
        setSessions(JSON.parse(stored));
      } else {
        const defaults: Record<string, number> = {};
        INITIAL_CLIENTS.forEach((c) => { defaults[c.id] = c.defaultUsed; });
        setSessions(defaults);
      }
    } catch {
      const defaults: Record<string, number> = {};
      INITIAL_CLIENTS.forEach((c) => { defaults[c.id] = c.defaultUsed; });
      setSessions(defaults);
    }
  }, []);

  const saveSessions = useCallback((next: Record<string, number>) => {
    setSessions(next);
    try { localStorage.setItem(LS_KEY, JSON.stringify(next)); } catch {}
  }, []);

  const addToast = useCallback((message: string) => {
    const id = toastCounter + 1;
    setToastCounter(id);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, [toastCounter]);

  const markUsed = (clientId: string) => {
    const client = INITIAL_CLIENTS.find((c) => c.id === clientId)!;
    const used = sessions[clientId] ?? client.defaultUsed;
    if (used >= client.total) return;
    const next = { ...sessions, [clientId]: used + 1 };
    saveSessions(next);
    const remaining = client.total - (used + 1);
    if (remaining === 0) {
      addToast(`${client.name} has used all sessions — time to renew!`);
    } else if (remaining <= 2) {
      addToast(`${client.name} has ${remaining} session${remaining === 1 ? "" : "s"} left.`);
    } else {
      addToast(`Session marked for ${client.name}.`);
    }
  };

  const sendRenewal = (client: Client) => {
    addToast(`Renewal reminder sent to ${client.name}!`);
  };

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    const token = form.clientName.toLowerCase().replace(/\s+/g, "-") + "-" + form.packageName.toLowerCase().replace(/\s+/g, "-");
    setCreatedLink(`/pay/${token}`);
  };

  const resetDemo = () => {
    const defaults: Record<string, number> = {};
    INITIAL_CLIENTS.forEach((c) => { defaults[c.id] = c.defaultUsed; });
    saveSessions(defaults);
    addToast("Demo reset to defaults.");
  };

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-sm">JM</div>
                <div>
                  <h1 className="text-xl font-bold text-stone-900">Jordan Miller</h1>
                  <p className="text-stone-500 text-sm">Strength &amp; Conditioning Coach</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={resetDemo}
                className="text-sm text-stone-500 hover:text-stone-700 border border-stone-300 px-3 py-1.5 rounded-lg transition-colors"
              >
                Reset Demo
              </button>
              <button
                onClick={() => { setShowModal(true); setCreatedLink(null); setForm({ clientName: "", packageName: "", sessions: "", price: "" }); }}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Client Package
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
              <div className="text-2xl font-bold text-stone-900">{INITIAL_CLIENTS.length}</div>
              <div className="text-stone-500 text-sm">Active Clients</div>
            </div>
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
              <div className="text-2xl font-bold text-stone-900">
                {INITIAL_CLIENTS.reduce((acc, c) => acc + (sessions[c.id] ?? c.defaultUsed), 0)}
              </div>
              <div className="text-stone-500 text-sm">Sessions Used</div>
            </div>
            <div className="bg-stone-50 rounded-xl p-4 border border-stone-100">
              <div className="text-2xl font-bold text-teal-600">
                {INITIAL_CLIENTS.reduce((acc, c) => {
                  const used = sessions[c.id] ?? c.defaultUsed;
                  return acc + Math.max(0, c.total - used);
                }, 0)}
              </div>
              <div className="text-stone-500 text-sm">Sessions Left</div>
            </div>
            <div className="bg-red-50 rounded-xl p-4 border border-red-100">
              <div className="text-2xl font-bold text-red-600">
                {INITIAL_CLIENTS.filter((c) => {
                  const used = sessions[c.id] ?? c.defaultUsed;
                  return c.total - used <= 2;
                }).length}
              </div>
              <div className="text-stone-500 text-sm">Need Renewal</div>
            </div>
          </div>
        </div>
      </div>

      {/* Client cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-lg font-semibold text-stone-700 mb-5">Client Packages</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {INITIAL_CLIENTS.map((client) => {
            const used = sessions[client.id] ?? client.defaultUsed;
            const remaining = Math.max(0, client.total - used);
            const pct = Math.round((used / client.total) * 100);
            const status = getStatus(remaining);

            return (
              <div
                key={client.id}
                className={`rounded-2xl p-6 border shadow-sm transition-all ${status.ring} ${remaining === 0 ? "ring-2 ring-red-300" : remaining <= 2 ? "ring-2 ring-yellow-300" : ""}`}
              >
                {/* Card header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">{client.name}</h3>
                    <p className="text-stone-500 text-sm">{client.package}</p>
                  </div>
                  <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                {/* Big number */}
                <div className="flex items-end gap-2 mb-3">
                  <span className={`text-5xl font-extrabold ${remaining === 0 ? "text-red-500" : remaining <= 2 ? "text-yellow-500" : "text-teal-600"}`}>
                    {remaining}
                  </span>
                  <span className="text-stone-400 text-sm mb-2">sessions remaining</span>
                </div>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-stone-400 mb-1">
                    <span>{used} used</span>
                    <span>{client.total} total</span>
                  </div>
                  <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${status.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => markUsed(client.id)}
                    disabled={remaining === 0}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      remaining === 0
                        ? "bg-stone-100 text-stone-400 cursor-not-allowed"
                        : "bg-teal-600 hover:bg-teal-700 text-white"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Mark Used
                  </button>
                  <button
                    onClick={() => sendRenewal(client)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Send Renewal
                  </button>
                </div>

                {/* View tracker link */}
                {client.id === "sarah" && (
                  <div className="mt-3 pt-3 border-t border-stone-100">
                    <Link
                      href="/track/demo-jordan-sarah"
                      className="text-teal-600 hover:text-teal-700 text-xs font-medium flex items-center gap-1"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      View client tracker →
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pay link demo */}
        <div className="mt-8 bg-teal-50 border border-teal-200 rounded-2xl p-6">
          <h3 className="text-teal-800 font-semibold mb-2 flex items-center gap-2">
            <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            Try the client payment flow
          </h3>
          <p className="text-teal-700 text-sm mb-4">
            See what Sarah K. sees when she receives her payment link. Click below to open the pay page.
          </p>
          <Link
            href="/pay/demo-jordan-sarah"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
          >
            Open Pay Page — Sarah K.
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>

      {/* New Package Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h2 className="text-xl font-bold text-stone-900">New Client Package</h2>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {!createdLink ? (
              <form onSubmit={handleCreatePackage} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Client Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Taylor R."
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Package Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Personal Training"
                    value={form.packageName}
                    onChange={(e) => setForm({ ...form, packageName: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Sessions</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="10"
                      value={form.sessions}
                      onChange={(e) => setForm({ ...form, sessions: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">Price ($)</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="400"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors mt-2"
                >
                  Create Package &amp; Get Pay Link
                </button>
              </form>
            ) : (
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Package Created!</h3>
                <p className="text-stone-500 text-sm mb-4">Share this payment link with your client:</p>
                <div className="bg-teal-50 border border-teal-200 rounded-xl px-4 py-3 text-teal-700 font-mono text-sm break-all mb-4">
                  coachkit.app{createdLink}
                </div>
                <button
                  onClick={() => { setShowModal(false); setCreatedLink(null); }}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-stone-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-xl animate-slide-up max-w-xs"
          >
            {t.message}
          </div>
        ))}
      </div>
    </main>
  );
}
