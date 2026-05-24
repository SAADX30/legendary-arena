"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signupAction } from "@/lib/auth-actions";
import type { SignupFormState } from "@/lib/schemas";

export function SignupForm() {
  const [state, action, pending] = useActionState<SignupFormState, FormData>(
    signupAction,
    undefined,
  );

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="username" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Callsign
        </label>
        <input
          id="username"
          name="username"
          placeholder="ShadowReaper"
          className="input-field"
          autoComplete="username"
          required
        />
        {state?.errors?.username && (
          <ErrorList errors={state.errors.username} />
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="warrior@arena.gg"
          className="input-field"
          autoComplete="email"
          required
        />
        {state?.errors?.email && <ErrorList errors={state.errors.email} />}
      </div>

      <div>
        <label htmlFor="password" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Secret passphrase
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          className="input-field"
          autoComplete="new-password"
          required
        />
        {state?.errors?.password && (
          <div className="mt-2 space-y-1">
            <p className="text-xs text-white/60">Your passphrase must:</p>
            <ul className="text-xs text-rose-400 space-y-0.5">
              {state.errors.password.map((e) => (
                <li key={e}>— {e}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {state?.message && (
        <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-4 py-3">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full py-3 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Forging your legend..." : "Enter the Arena"}
      </button>

      <p className="text-center text-sm text-white/50">
        Already a champion?{" "}
        <Link href="/login" className="text-cyan hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}

function ErrorList({ errors }: { errors: string[] }) {
  return (
    <ul className="mt-2 text-xs text-rose-400 space-y-0.5">
      {errors.map((e) => (
        <li key={e}>— {e}</li>
      ))}
    </ul>
  );
}
