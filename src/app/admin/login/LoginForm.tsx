"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="mt-6 space-y-3">
      <label className="block">
        <span className="text-xs text-ash">Password</span>
        <input
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="mt-1.5 w-full rounded-xl border border-rule-strong bg-[#0e0e10] px-4 py-3 text-bone outline-none focus:border-bone/60"
        />
      </label>
      {state.error && <p className="text-sm text-[#ff8a80]">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-primary w-full justify-center disabled:opacity-60">
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
