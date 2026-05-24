import { STORE_ITEMS } from "@/lib/store-items";
import { StoreCard } from "@/components/StoreCard";
import { HeroBackground } from "@/components/HeroBackground";
import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";

export default async function StorePage() {
  const session = (await getSession())!;
  const user = getUserById(session.userId);

  const categories = ["All", "Skin", "Loot Crate", "Emote", "Banner", "Bundle"] as const;

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-magenta/80">The Vault</p>
            <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">
              Store
            </h1>
            <p className="mt-3 text-white/60 max-w-xl">
              Mythic skins, evolving emotes, and animated banners. The good stuff is gated by drop window — grab it
              while you can.
            </p>
          </div>
          <div className="flex gap-3">
            <CurrencyBadge label="Gold" value={user?.gold ?? 0} symbol="◆" color="text-gold" border="border-gold/40 bg-gold/5" />
            <CurrencyBadge label="Gems" value={user?.gems ?? 0} symbol="◇" color="text-magenta" border="border-magenta/40 bg-magenta/5" />
          </div>
        </div>

        {/* Featured banner */}
        <div className="mt-10 gradient-border rounded-3xl p-8 sm:p-10 overflow-hidden relative">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-magenta/20 via-violet/10 to-cyan/15" />
          <div className="absolute inset-0 -z-10 bg-grid opacity-50" />
          <div className="flex flex-wrap items-center gap-8">
            <div className="text-8xl animate-float drop-shadow-[0_0_40px_rgba(217,70,239,0.7)]">💀</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-magenta">Limited Drop · 14 Days</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black tracking-tight neon-text-magenta">
                Void Reaper
              </h2>
              <p className="mt-2 text-white/70 max-w-xl">
                A Mythic-tier skin that evolves with every kill streak. Only 10,000 will ever drop.
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-mono text-white/40">Price</p>
              <p className="mt-1 font-display text-3xl font-bold text-magenta">
                ◇ 1,200
              </p>
            </div>
          </div>
        </div>

        {/* Filters (visual only) */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((c, i) => (
            <button
              key={c}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest border transition ${
                i === 0
                  ? "border-cyan/60 bg-cyan/10 text-cyan"
                  : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {STORE_ITEMS.map((item) => (
            <StoreCard key={item.id} item={item} />
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-white/40 font-mono">
          Purchases unlock items in your inventory · Earn gold by playing matches · Gems can be earned from quests &
          tournaments
        </p>
      </section>
    </main>
  );
}

function CurrencyBadge({
  label,
  value,
  symbol,
  color,
  border,
}: {
  label: string;
  value: number;
  symbol: string;
  color: string;
  border: string;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl border ${border} px-4 py-3`}>
      <span className={`text-2xl ${color}`}>{symbol}</span>
      <div>
        <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
        <p className={`font-display text-xl font-bold ${color}`}>{value.toLocaleString()}</p>
      </div>
    </div>
  );
}
