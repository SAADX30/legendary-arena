import Link from "next/link";
import { notFound } from "next/navigation";
import { CYBER_CUP_BRACKET, getTournament, TOURNAMENTS } from "@/lib/tournaments";
import { HeroBackground } from "@/components/HeroBackground";

export function generateStaticParams() {
  return TOURNAMENTS.map((t) => ({ id: t.id }));
}

export default async function TournamentDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const t = getTournament(id);
  if (!t) notFound();

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-16">
        <Link href="/arena/tournaments" className="text-xs font-mono uppercase tracking-widest text-white/50 hover:text-cyan">
          ← All tournaments
        </Link>

        <div className="mt-6 glass rounded-3xl p-8 sm:p-10 gradient-border overflow-hidden relative">
          <div className="flex flex-wrap items-start gap-8">
            <div className="text-7xl animate-float drop-shadow-[0_0_30px_rgba(217,70,239,0.7)]">{t.emoji}</div>
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-mono uppercase tracking-widest text-cyan">
                {t.game} · {t.format}
              </span>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black tracking-tight neon-text">
                {t.name}
              </h1>
              <p className="mt-2 text-white/60">{t.startsAt}</p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Stat label="Prize Pool" value={t.prize} accent="text-gold" />
                <Stat label="Players" value={`${t.participants.toLocaleString()}`} accent="text-cyan" />
                <Stat label="Capacity" value={t.maxParticipants.toLocaleString()} accent="text-violet" />
                <Stat label="Status" value={t.status} accent="text-magenta" />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button className="btn-primary px-7 py-3">Register your squad</button>
                <button className="btn-ghost px-7 py-3">Watch live</button>
              </div>
            </div>
          </div>
        </div>

        {/* Live bracket */}
        <div className="mt-12">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Live Bracket</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Path to the throne</h2>
          <p className="text-white/50 mt-1 text-sm">Sample bracket — see how the chaos unfolds.</p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CYBER_CUP_BRACKET.map((round) => (
              <div key={round.round}>
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-3">{round.round}</p>
                <ul className="space-y-3">
                  {round.matches.map((m) => (
                    <li
                      key={m.id}
                      className={`glass rounded-xl p-3 border ${
                        m.status === "live"
                          ? "border-emerald-400/40"
                          : m.status === "final"
                          ? "border-white/10"
                          : "border-white/5"
                      }`}
                    >
                      {m.time && (
                        <p className={`text-[10px] font-mono uppercase tracking-widest mb-2 ${
                          m.status === "live" ? "text-emerald-300" : "text-white/40"
                        }`}>
                          {m.status === "live" && <span className="mr-1">●</span>}{m.time}
                        </p>
                      )}
                      <BracketTeamRow team={m.team1} />
                      <div className="my-1 h-px bg-white/5" />
                      <BracketTeamRow team={m.team2} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Rules */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold mb-3">Rules</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>— Players must be Diamond rank or higher</li>
              <li>— No external tools or input enhancers</li>
              <li>— Cross-region squads permitted in Open</li>
              <li>— Best of 3 group stage, Best of 5 finals</li>
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold mb-3">Prize distribution</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>— <span className="text-gold">1st</span>: 40% of pool + Mythic skin + title</li>
              <li>— <span className="text-violet">2nd</span>: 22% + Legendary skin</li>
              <li>— <span className="text-cyan">3rd–4th</span>: 12% each + Epic emote</li>
              <li>— <span className="text-white/70">5th–8th</span>: 3.5% each + Loot crate</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3">
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
      <p className={`mt-1 font-display font-bold ${accent}`}>{value}</p>
    </div>
  );
}

function BracketTeamRow({
  team,
}: {
  team: { name: string; score: number; winner?: boolean; seed: number };
}) {
  return (
    <div className={`flex items-center justify-between gap-2 ${team.winner ? "" : "opacity-60"}`}>
      <span className="flex items-center gap-2 min-w-0">
        <span className="text-[10px] font-mono text-white/30 w-5 text-center">#{team.seed || "-"}</span>
        <span className={`truncate text-sm ${team.winner ? "text-cyan" : ""}`}>{team.name}</span>
      </span>
      <span className={`font-display font-bold ${team.winner ? "text-cyan" : "text-white/50"}`}>
        {team.score}
      </span>
    </div>
  );
}
