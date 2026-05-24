import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameBySlug, GAMES } from "@/lib/games";
import { HeroBackground } from "@/components/HeroBackground";

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }));
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-16">
        <Link href="/arena/games" className="text-xs font-mono uppercase tracking-widest text-white/50 hover:text-cyan">
          ← All games
        </Link>

        <div className="mt-6 glass rounded-3xl p-8 sm:p-12 gradient-border overflow-hidden">
          <div className="flex flex-wrap items-start gap-8">
            <div className="text-7xl drop-shadow-[0_0_40px_rgba(139,92,246,0.6)] animate-float">
              {game.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-mono uppercase tracking-widest text-cyan">
                {game.genre} · {game.players}
              </span>
              <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">
                {game.title}
              </h1>
              <p className="mt-2 text-magenta font-medium">{game.tagline}</p>
              <p className="mt-6 text-white/70 leading-relaxed max-w-2xl">
                {game.description}
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <Stat label="Rating" value={`★ ${game.rating}`} />
                <Stat label="Difficulty" value={game.difficulty} />
                <Stat label="Mode" value={game.players} />
                <Stat label="Status" value={game.status} />
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <button className="btn-primary px-7 py-3" disabled={game.status === "Coming Soon"}>
                  {game.status === "Coming Soon" ? "Coming Soon" : "Queue up"}
                </button>
                <Link href="/arena" className="btn-ghost px-7 py-3">
                  Back to dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold mb-3">Pro tips</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>— Master the map rotation before chasing kills.</li>
              <li>— Ping your team. Comms win matches, not aim.</li>
              <li>— Don&apos;t fight off-angle. Hold the high ground.</li>
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-lg font-bold mb-3">Season rewards</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>— <span className="text-gold">Mythic skin</span> · Top 100 placements</li>
              <li>— <span className="text-violet">Animated banner</span> · 50 ranked wins</li>
              <li>— <span className="text-cyan">Loot crate</span> · 10 daily quests done</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3">
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
      <p className="mt-1 font-display font-bold">{value}</p>
    </div>
  );
}
