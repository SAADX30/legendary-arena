"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/lib/auth-actions";
import type { LoginFormState } from "@/lib/schemas";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginFormState, FormData>(
    loginAction,
    undefined,
  );

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="identifier" className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
          Email or Callsign
        </label>
        <input
          id="identifier"
          name="identifier"
          placeholder="warrior@arena.gg"
          className="input-field"
          autoComplete="username"
          required
        />
        {state?.errors?.identifier && (
          <ErrorList errors={state.errors.identifier} />
        )}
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
          autoComplete="current-password"
          required
        />
        {state?.errors?.password && <ErrorList errors={state.errors.password} />}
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
        {pending ? "Authenticating..." : "Resume the Hunt"}
      </button>

      <div className="rounded-lg bg-white/[0.02] border border-white/5 p-3 text-xs text-white/50">
        <p className="font-mono uppercase tracking-widest text-[10px] text-cyan mb-1">Demo accounts</p>
        <p><span className="text-white/70">ShadowReaper</span> / <span className="text-white/70">Legend!23</span></p>
        <p><span className="text-white/70">PixelWolf</span> / <span className="text-white/70">Legend!23</span></p>
      </div>

      <p className="text-center text-sm text-white/50">
        New to the Arena?{" "}
        <Link href="/signup" className="text-cyan hover:underline">
          Create account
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
