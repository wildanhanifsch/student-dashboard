"use client";

import { useActionState } from "react";

import { loginAction, type LoginState } from "@/app/login/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-[color:var(--surface)]/92 p-7 shadow-[0_25px_80px_rgba(3,31,40,0.10)] backdrop-blur">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]">Sign In</p>
        <h2 className="font-[family-name:var(--font-heading)] text-3xl tracking-tight text-[color:var(--brand-navy)]">Welcome back</h2>
        <p className="text-sm leading-6 text-[color:var(--brand-text-muted)]">Enter your account credentials to access the student dashboard.</p>
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="text-sm font-semibold text-[color:var(--brand-blue)]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="name@altaglobalschool.sch.id"
          className="w-full rounded-2xl border border-[var(--border)] bg-[color:var(--surface-soft)] px-4 py-3 text-sm text-[color:var(--brand-navy)] outline-none transition focus:border-[color:var(--brand-sky)] focus:bg-white"
          required
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="password" className="text-sm font-semibold text-[color:var(--brand-blue)]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password"
          className="w-full rounded-2xl border border-[var(--border)] bg-[color:var(--surface-soft)] px-4 py-3 text-sm text-[color:var(--brand-navy)] outline-none transition focus:border-[color:var(--brand-sky)] focus:bg-white"
          required
        />
      </div>

      {state.error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{state.error}</p> : null}

      <button
        type="submit"
        className="w-full rounded-2xl bg-[color:var(--brand-navy)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--brand-blue)] disabled:cursor-not-allowed disabled:bg-slate-400"
        disabled={pending}
      >
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
