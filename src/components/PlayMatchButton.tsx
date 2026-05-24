"use client";

import { useState, useTransition } from "react";
import { playMatchAction } from "@/lib/arena-actions";

export function PlayMatchButton({ className = "" }: { className?: string }) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  function play() {
    setResult(null);
    startTransition(async () => {
      const r = await playMatchAction();
      if (r.ok) setResult({ ok: true, text: r.message });
      else setResult({ ok: false, text: r.error });
    });
  }

  return (
    <div className={`flex flex-col items-end gap-2 ${className}`}>
      <button onClick={play} disabled={pending} className="btn-primary px-6 py-3 disabled:opacity-60">
        {pending ? "Queueing..." : "Quick match →"}
      </button>
      {result && (
        <p
          className={`text-xs font-mono px-3 py-1.5 rounded-full border ${
            result.ok && result.text.startsWith("Victory")
              ? "text-emerald-300 border-emerald-400/30 bg-emerald-400/5"
              : result.ok
              ? "text-rose-300 border-rose-500/30 bg-rose-500/5"
              : "text-rose-400 border-rose-500/30 bg-rose-500/5"
          }`}
        >
          {result.text}
        </p>
      )}
    </div>
  );
}
