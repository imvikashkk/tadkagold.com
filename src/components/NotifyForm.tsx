"use client";

import { useState, type FormEvent } from "react";

// Dummy form: nothing is sent anywhere yet. Hook it up to a backend before launch.
export function NotifyForm({ id = "notify" }: { id?: string }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div className="glass mx-auto flex max-w-lg items-center gap-3 rounded-2xl px-5 py-4 text-left">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="font-semibold text-white">You&apos;re on the list!</p>
          <p className="text-sm text-white/60">We&apos;ll email <span className="text-white/80">{email}</span> the moment Tadka Gold goes live.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto w-full max-w-lg">
      <div className="glass flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:rounded-full">
        <label htmlFor={id} className="sr-only">Email address</label>
        <input
          id={id}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white placeholder:text-white/40 focus:outline-none"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <button type="submit" className="btn-brand rounded-xl px-6 py-3 font-semibold sm:rounded-full">
          Notify Me
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-sm text-rose-400">{error}</p>
      )}
    </form>
  );
}
