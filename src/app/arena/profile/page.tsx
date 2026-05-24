import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";
import { ACHIEVEMENTS, RARITY_STYLES } from "@/lib/achievements";
import { RECENT_MATCHES } from "@/lib/games";
import { HeroBackground } from "@/components/HeroBackground";
import { ProfileEditForm } from "@/components/ProfileEditForm";
import { PlayMatchButton } from "@/components/PlayMatchButton";

const RANK_STYLES: Record<string, string> = {
  Mythic: "text-magenta neon-text-magenta",
  Diamond: "text-cyan",
  Platinum: "text-violet",
  Gold: "text-gold",
  Silver: "text-white/70",
  Bronze: "text-amber-500/80",
};

export default async function ProfilePage() {
  const session = (await getSession())!;
  const user = getUserById(session.userId);
  if (!user) return null;

  const winRate = user.wins + user.losses === 0 ? 0 : Math.round((user.wins / (user.wins + user.losses)) * 100);
  const xpThisLevel = user.xp % 2000;
  const xpPct = (xpThisLevel / 2000) * 100;
  const rankStyle = RANK_STYLES[user.rank] ?? "text-white/80";

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-16">
        {/* Header card */}
        <div className="glass rounded-3xl p-8 gradient-border overflow-hidden relative">
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-violet/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-magenta/20 blur-3xl" />
          <div className="relative flex flex-wrap items-start gap-8">
            <div className="h-28 w-28 rounded-2xl bg-gradient-to-br from-cyan via-violet to-magenta flex items-center justify-center font-display text-5xl font-black shrink-0 glow-violet">
              {user.username.slice(0, 1).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">{user.title}</p>
              <h1 className="mt-1 font-display text-5xl font-black tracking-tight neon-text break-words">
                {user.username}
              </h1>
              {user.bio && <p className="mt-3 text-white/70 max-w-xl">{user.bio}</p>}

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                <span className={`font-display font-bold ${rankStyle}`}>{user.rank}</span>
                <span className="text-white/30">·</span>
                <span className="text-white/60">Level {user.level}</span>
                <span className="text-white/30">·</span>
                <span className="text-white/60">{user.wins}W / {user.losses}L</span>
                <span className="text-white/30">·</span>
                <span className="text-cyan">{winRate}% win rate</span>
              </div>

              <div className="mt-4 max-w-md">
                <div className="flex items-center justify-between text-[11px] font-mono text-white/40 mb-1">
                  <span>Level progress</span>
                  <span>{xpThisLevel.toLocaleString()} / 2,000 XP</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan via-violet to-magenta" style={{ width: `${xpPct}%` }} />
                </div>
              </div>
            </div>
            <PlayMatchButton />
          </div>
        </div>

        {/* Stats grid */}
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Stat label="Gold" value={user.gold.toLocaleString()} symbol="◆" color="text-gold" />
          <Stat label="Gems" value={user.gems.toLocaleString()} symbol="◇" color="text-magenta" />
          <Stat label="Total XP" value={user.xp.toLocaleString()} symbol="✦" color="text-cyan" />
          <Stat label="Friends" value={user.friends.length.toString()} symbol="◉" color="text-violet" />
        </div>

        {/* Achievements + edit + matches */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <div className="flex items-end justify-between mb-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-gold/80">Achievements</p>
                <h2 className="mt-1 font-display text-2xl font-bold">
                  Trophies <span className="text-white/40 text-base">· {user.achievements.length}/{ACHIEVEMENTS.length}</span>
                </h2>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {ACHIEVEMENTS.map((a) => {
                const unlocked = user.achievements.includes(a.id);
                const style = RARITY_STYLES[a.rarity];
                return (
                  <div
                    key={a.id}
                    className={`relative rounded-xl border p-4 transition ${
                      unlocked
                        ? `bg-gradient-to-br ${style.bg} ring-1 ${style.ring}`
                        : "bg-white/[0.02] border-white/5 opacity-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`text-3xl ${unlocked ? "" : "grayscale"}`}>{a.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium truncate">{a.title}</p>
                          <span className={`text-[10px] font-mono uppercase tracking-widest ${style.text}`}>
                            {a.rarity}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 mt-1">{a.description}</p>
                      </div>
                    </div>
                    {!unlocked && (
                      <p className="mt-2 text-[10px] font-mono text-white/30 text-right">Locked</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-violet/80">Edit</p>
              <h2 className="mt-1 font-display text-2xl font-bold mb-5">Forge your identity</h2>
              <ProfileEditForm initialBio={user.bio} initialTitle={user.title} />
            </div>

            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Battle log</p>
              <h2 className="mt-1 font-display text-xl font-bold mb-4">Recent matches</h2>
              <ul className="space-y-2.5">
                {RECENT_MATCHES.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5">
                    <span className={`h-9 w-1 rounded-full ${m.result === "Victory" ? "bg-emerald-400" : "bg-rose-500"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{m.game}</p>
                      <p className="text-[11px] font-mono text-white/40">{m.kda} · {m.duration}</p>
                    </div>
                    <p className={`text-xs font-semibold ${m.result === "Victory" ? "text-emerald-300" : "text-rose-400"}`}>
                      {m.result}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value, symbol, color }: { label: string; value: string; symbol: string; color: string }) {
  return (
    <div className="glass rounded-2xl p-5">
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={`text-2xl ${color}`}>{symbol}</span>
        <p className={`font-display text-3xl font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );
}
