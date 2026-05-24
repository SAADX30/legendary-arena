import { TOURNAMENTS } from "@/lib/tournaments";
import { TournamentCard } from "@/components/TournamentCard";
import { HeroBackground } from "@/components/HeroBackground";

export default function TournamentsPage() {
  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-gold/80">Compete · Conquer · Cash</p>
        <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">Tournaments</h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          From open qualifiers to invitational finals — every cup is your shot at the wall of legends.
        </p>

        {/* Total prize pool banner */}
        <div className="mt-10 gradient-border rounded-3xl p-8 overflow-hidden relative">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gold/15 via-violet/10 to-magenta/15" />
          <div className="absolute inset-0 -z-10 bg-grid opacity-50" />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-gold">Season 9 · Total prize pool</p>
              <p className="mt-2 font-display text-6xl sm:text-7xl font-black bg-gradient-to-r from-gold via-magenta to-cyan bg-clip-text text-transparent">
                $1,740,000
              </p>
              <p className="mt-2 text-white/60">Distributed across 5 active tournaments. Open qualifiers daily.</p>
            </div>
            <div className="text-right">
              <div className="grid grid-cols-2 gap-4">
                <Stat label="Live now" value="2" accent="text-emerald-300" />
                <Stat label="Open registration" value="1" accent="text-cyan" />
                <Stat label="Upcoming" value="2" accent="text-violet" />
                <Stat label="Total players" value="12.1K" accent="text-magenta" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOURNAMENTS.map((t) => (
            <TournamentCard key={t.id} t={t} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3">
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
      <p className={`font-display text-2xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}
