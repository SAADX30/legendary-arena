"use client";

import { useState, useTransition } from "react";
import { buyItemAction } from "@/lib/arena-actions";
import { RARITY_BORDER, RARITY_TEXT, type StoreItem } from "@/lib/store-items";

export function StoreCard({ item }: { item: StoreItem }) {
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const borderGrad = RARITY_BORDER[item.rarity];
  const rarityColor = RARITY_TEXT[item.rarity];

  function buy(currency: "gold" | "gems") {
    setMsg(null);
    startTransition(async () => {
      const r = await buyItemAction(item.id, currency);
      if (r.ok) setMsg({ ok: true, text: r.message });
      else setMsg({ ok: false, text: r.error });
    });
  }

  return (
    <div className="relative">
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${borderGrad} opacity-60 blur-md`} />
      <div className="relative h-full glass rounded-2xl p-5 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className={`text-[10px] font-mono uppercase tracking-widest ${rarityColor}`}>
              {item.rarity} · {item.category}
            </span>
            <span className="text-[10px] font-mono text-white/40">{item.game}</span>
          </div>
          <div className="flex gap-1">
            {item.hot && (
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-magenta/20 text-magenta border border-magenta/40">
                🔥 Hot
              </span>
            )}
            {item.newDrop && (
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan/20 text-cyan border border-cyan/40">
                New
              </span>
            )}
          </div>
        </div>

        <div
          className={`mt-5 mb-5 rounded-xl aspect-[4/3] grid place-items-center text-7xl bg-gradient-to-br ${borderGrad} bg-opacity-10 relative overflow-hidden`}
          style={{ background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.08), transparent 60%)` }}
        >
          <span className="drop-shadow-[0_0_30px_rgba(217,70,239,0.6)]">{item.emoji}</span>
        </div>

        <h3 className="font-display text-lg font-bold tracking-wide">{item.name}</h3>
        <p className="text-sm text-white/55 mb-4 flex-1">{item.tagline}</p>

        <div className="flex gap-2">
          {item.priceGold !== null && (
            <button
              type="button"
              onClick={() => buy("gold")}
              disabled={pending}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gold/40 bg-gold/5 hover:bg-gold/10 text-gold text-sm font-mono px-3 py-2 transition disabled:opacity-50"
            >
              <span>◆</span>
              <span>{item.priceGold.toLocaleString()}</span>
            </button>
          )}
          {item.priceGems !== null && (
            <button
              type="button"
              onClick={() => buy("gems")}
              disabled={pending}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-magenta/40 bg-magenta/5 hover:bg-magenta/10 text-magenta text-sm font-mono px-3 py-2 transition disabled:opacity-50"
            >
              <span>◇</span>
              <span>{item.priceGems.toLocaleString()}</span>
            </button>
          )}
        </div>

        {msg && (
          <p
            className={`mt-3 text-xs px-3 py-2 rounded-lg border ${
              msg.ok
                ? "text-emerald-300 border-emerald-400/30 bg-emerald-400/5"
                : "text-rose-400 border-rose-500/30 bg-rose-500/5"
            }`}
          >
            {msg.text}
          </p>
        )}
      </div>
    </div>
  );
}
