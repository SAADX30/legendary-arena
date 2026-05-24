import Link from "next/link";
import { getSession } from "@/lib/session";
import { getUserById, getLeaderboard } from "@/lib/users";
import { GAMES, DAILY_QUESTS, RECENT_MATCHES } from "@/lib/games";
import { GameCard } from "@/components/GameCard";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { HeroBackground } from "@/components/HeroBackground";
import { QuestList } from "@/components/QuestList";
import { PlayMatchButton } from "@/components/PlayMatchButton";
import { TOURNAMENTS } from "@/lib/tournaments";
import { NEWS, NEWS_TAG_STYLES } from "@/lib/news";

export default async function ArenaDashboardPage() {
  const session = (await getSession())!;
  const user = getUserById(session.userId);
  const top = getLeaderboard(5);
  const featured = GAMES.filter((g) => g.status === "Live").slice(0, 3);

  const xpThisLevel = user ? user.xp % 2000 : 0;
  const xpNeeded = 2000;
  const xpPct = (xpThisLevel / xpNeeded) * 100;

  return (
    <main className="relative">
      <HeroBackground />

      <section className="mx-auto max-w-7xl px-6 pt-12 pb-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">
              Welcome back
            </p>
            <h1 className="mt-2 font-display text-5xl sm:text-6xl font-black tracking-tight neon-text">
              {session.username}
            </h1>
            <p className="mt-3 text-white/60">
              Your throne awaits. Today&apos;s quests are loaded — let&apos;s rack up some XP.
            </p>
          </div>
          <PlayMatchButton />
        </div>
      </section>

      {/* Stats row */}
      <section className="mx-auto max-w-7xl px-6 grid gap-4 md:grid-cols-4">
        <StatCard label="Level" value={user?.level.toString() ?? "1"} accent="cyan" hint={`XP ${xpThisLevel}/${xpNeeded}`} progress={xpPct} />
        <StatCard label="Global Rank" value={user?.rank ?? "Bronze"} accent="magenta" hint="Top 0.4% players" />
        <StatCard label="Wins" value={(user?.wins ?? 0).toString()} accent="gold" hint={`${user?.losses ?? 0} losses`} />
        <StatCard
          label="Win rate"
          value={`${winRate(user?.wins ?? 0, user?.losses ?? 0)}%`}
          accent="violet"
          hint="Last 30 days"
        />
      </section>

      {/* Quests & matches */}
      <section className="mx-auto max-w-7xl px-6 mt-12 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-magenta/80">Daily quests</p>
              <h2 className="mt-1 font-display text-2xl font-bold">Today&apos;s contracts</h2>
            </div>
            <span className="text-xs font-mono text-white/40">Resets in 14:22:08</span>
          </div>
          <QuestList quests={DAILY_QUESTS} />
        </div>

        <div className="glass rounded-2xl p-6">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Recent matches</p>
          <h2 className="mt-1 font-display text-2xl font-bold">Battle log</h2>
          <ul className="mt-5 space-y-3">
            {RECENT_MATCHES.map((m) => (
              <li
                key={m.id}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5"
              >
                <span
                  className={`h-9 w-1 rounded-full ${
                    m.result === "Victory" ? "bg-emerald-400" : "bg-rose-500"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{m.game}</p>
                  <p className="text-[11px] font-mono text-white/40">
                    {m.kda} · {m.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-semibold ${m.result === "Victory" ? "text-emerald-300" : "text-rose-400"}`}>
                    {m.result}
                  </p>
                  <p className="text-[11px] font-mono text-cyan">+{m.xp} XP</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured games */}
      <section className="mx-auto max-w-7xl px-6 mt-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Featured</p>
            <h2 className="mt-1 font-display text-3xl font-bold">Jump back in</h2>
          </div>
          <Link href="/arena/games" className="btn-ghost text-sm py-2 px-4">
            All games →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((g) => (
            <GameCard key={g.slug} game={g} href={`/arena/games/${g.slug}`} />
          ))}
        </div>
      </section>

      {/* Tournaments + News */}
      <section className="mx-auto max-w-7xl px-6 mt-16 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-gold/80">Active cups</p>
              <h2 className="mt-1 font-display text-2xl font-bold">Tournaments live now</h2>
            </div>
            <Link href="/arena/tournaments" className="btn-ghost text-sm py-2 px-4">All →</Link>
          </div>
          <ul className="space-y-3">
            {TOURNAMENTS.slice(0, 3).map((t) => (
              <li key={t.id}>
                <Link href={`/arena/tournaments/${t.id}`} className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] p-4 transition">
                  <span className="text-3xl">{t.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{t.name}</p>
                    <p className="text-[11px] font-mono text-white/40 mt-0.5">{t.format} · {t.startsAt}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-gold font-display font-bold">{t.prize}</p>
                    <p className={`text-[10px] font-mono uppercase tracking-widest ${
                      t.status === "Live" ? "text-emerald-300" : t.status === "Registration Open" ? "text-cyan" : "text-white/40"
                    }`}>
                      {t.status === "Live" && <span className="mr-1">●</span>}{t.status}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Patch notes</p>
              <h2 className="mt-1 font-display text-2xl font-bold">News</h2>
            </div>
            <Link href="/news" className="btn-ghost text-sm py-1.5 px-3">All →</Link>
          </div>
          <ul className="space-y-3">
            {NEWS.slice(0, 3).map((n) => (
              <li key={n.id}>
                <Link href={`/news/${n.id}`} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] p-3 transition">
                  <span className="text-2xl">{n.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[9px] font-mono uppercase tracking-widest text-white/50">
                      <span className={`px-1.5 py-0.5 rounded-full border ${NEWS_TAG_STYLES[n.tag]}`}>{n.tag}</span>
                      <span>{n.date}</span>
                    </div>
                    <p className="text-sm font-medium mt-1 truncate">{n.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="mx-auto max-w-7xl px-6 mt-16 pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-magenta/80">Top players</p>
            <h2 className="mt-1 font-display text-3xl font-bold">Champions on the rise</h2>
          </div>
          <Link href="/arena/leaderboard" className="btn-ghost text-sm py-2 px-4">
            Full leaderboard →
          </Link>
        </div>
        <LeaderboardTable users={top} highlight={user?.id} />
      </section>
    </main>
  );
}

function winRate(w: number, l: number) {
  const total = w + l;
  if (total === 0) return 0;
  return Math.round((w / total) * 100);
}

function StatCard({
  label,
  value,
  hint,
  accent,
  progress,
}: {
  label: string;
  value: string;
  hint: string;
  accent: "cyan" | "violet" | "magenta" | "gold";
  progress?: number;
}) {
  const ring =
    accent === "cyan"
      ? "from-cyan to-violet"
      : accent === "violet"
      ? "from-violet to-magenta"
      : accent === "magenta"
      ? "from-magenta to-violet"
      : "from-gold to-magenta";
  return (
    <div className="relative glass rounded-2xl p-5 overflow-hidden">
      <div className={`absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${ring} opacity-20 blur-2xl`} />
      <p className="text-[11px] font-mono uppercase tracking-widest text-white/50">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold bg-gradient-to-r from-cyan to-magenta bg-clip-text text-transparent">
        {value}
      </p>
      <p className="mt-1 text-xs text-white/40">{hint}</p>
      {typeof progress === "number" && (
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${ring}`}
            style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
          />
        </div>
      )}
    </div>
  );
}
