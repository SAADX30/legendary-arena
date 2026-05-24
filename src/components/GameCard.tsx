import Link from "next/link";
import type { Game } from "@/lib/games";

const ACCENTS: Record<Game["accent"], { from: string; to: string; text: string; shadow: string }> = {
  cyan: { from: "from-cyan/40", to: "to-violet/10", text: "text-cyan", shadow: "shadow-[0_0_40px_rgba(34,211,238,0.25)]" },
  violet: { from: "from-violet/40", to: "to-magenta/10", text: "text-violet", shadow: "shadow-[0_0_40px_rgba(139,92,246,0.3)]" },
  magenta: { from: "from-magenta/40", to: "to-violet/10", text: "text-magenta", shadow: "shadow-[0_0_40px_rgba(217,70,239,0.3)]" },
  gold: { from: "from-gold/40", to: "to-rose-500/10", text: "text-gold", shadow: "shadow-[0_0_40px_rgba(251,191,36,0.25)]" },
  emerald: { from: "from-emerald-400/40", to: "to-cyan/10", text: "text-emerald-300", shadow: "shadow-[0_0_40px_rgba(52,211,153,0.25)]" },
  rose: { from: "from-rose-500/40", to: "to-magenta/10", text: "text-rose-300", shadow: "shadow-[0_0_40px_rgba(244,63,94,0.25)]" },
};

export function GameCard({ game, href }: { game: Game; href?: string }) {
  const accent = ACCENTS[game.accent];
  const card = (
    <div
      className={`group relative h-full glass rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 ${accent.shadow}`}
    >
      <div
        className={`absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br ${accent.from} ${accent.to} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`}
      />
      <div className="relative flex items-start justify-between">
        <div className="text-5xl drop-shadow-[0_0_18px_rgba(139,92,246,0.6)]">
          {game.emoji}
        </div>
        <span
          className={`text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border ${
            game.status === "Live"
              ? "border-emerald-400/40 text-emerald-300 bg-emerald-400/5"
              : game.status === "Beta"
              ? "border-cyan/40 text-cyan bg-cyan/5"
              : "border-white/15 text-white/50 bg-white/5"
          }`}
        >
          {game.status === "Live" && <span className="mr-1">●</span>}
          {game.status}
        </span>
      </div>
      <div className="relative mt-6 space-y-2">
        <h3 className="font-display text-2xl font-bold tracking-wide">{game.title}</h3>
        <p className={`text-sm font-medium ${accent.text}`}>{game.tagline}</p>
        <p className="text-sm text-white/60 leading-relaxed">{game.description}</p>
      </div>
      <div className="relative mt-6 flex items-center justify-between text-xs font-mono text-white/50 pt-4 border-t border-white/5">
        <span>{game.genre}</span>
        <span>{game.players}</span>
        <span className="flex items-center gap-1">
          <span className="text-gold">★</span> {game.rating.toFixed(1)}
        </span>
      </div>
    </div>
  );
  return href ? (
    <Link href={href} className="block h-full">
      {card}
    </Link>
  ) : (
    card
  );
}
