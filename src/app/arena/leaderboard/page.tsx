import { getSession } from "@/lib/session";
import { getLeaderboard } from "@/lib/users";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { HeroBackground } from "@/components/HeroBackground";

export default async function LeaderboardPage() {
  const session = await getSession();
  const top = getLeaderboard(50);

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-magenta/80">
          The Hall of Champions
        </p>
        <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">
          Global Leaderboard
        </h1>
        <p className="mt-3 text-white/60">
          Live rankings · Season 9 · Refreshed every match
        </p>

        <div className="mt-10">
          <LeaderboardTable users={top} highlight={session?.userId} />
        </div>
      </section>
    </main>
  );
}
