import Link from "next/link";
import type { Tournament } from "@/lib/tournaments";

const ACCENT: Record<Tournament["accent"], { ring: string; from: string; text: string }> = {
  cyan: { ring: "border-cyan/40", from: "from-cyan/30", text: "text-cyan" },
  violet: { ring: "border-violet/40", from: "from-violet/30", text: "text-violet" },
  magenta: { ring: "border-magenta/40", from: "from-magenta/30", text: "text-magenta" },
  gold: { ring: "border-gold/40", from: "from-gold/30", text: "text-gold" },
};

export function TournamentCard({ t }: { t: Tournament }) {
  const a = ACCENT[t.accent];
  const pct = (t.participants / t.maxParticipants) * 100;
  return (
    <Link href={`/arena/tournaments/${t.id}`} className="group">
      <div className={`relative h-full glass rounded-2xl p-6 overflow-hidden border ${a.ring}`}>
        <div className={`absolute -top-20 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${a.from} to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition`} />
        <div className="relative flex items-start justify-between">
          <span className="text-5xl drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]">{t.emoji}</span>
          <span
            className={`text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border ${
              t.status === "Live"
                ? "border-emerald-400/40 text-emerald-300 bg-emerald-400/5"
                : t.status === "Registration Open"
                ? "border-cyan/40 text-cyan bg-cyan/5"
                : "border-white/15 text-white/50 bg-white/5"
            }`}
          >
            {t.status === "Live" && <span className="mr-1">●</span>}
            {t.status}
          </span>
        </div>
        <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{t.name}</h3>
        <p className={`mt-1 text-xs font-mono uppercase tracking-widest ${a.text}`}>{t.game} · {t.format}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Prize</p>
            <p className={`font-display font-bold ${a.text}`}>{t.prize}</p>
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Schedule</p>
            <p className="text-white/80">{t.startsAt}</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1.5">
            <span>{t.participants.toLocaleString()} / {t.maxParticipants.toLocaleString()} warriors</span>
            <span>{Math.round(pct)}% full</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan via-violet to-magenta" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </Link>
  );
}
