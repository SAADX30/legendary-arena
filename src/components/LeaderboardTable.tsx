import type { UserRecord } from "@/lib/users";

const RANK_STYLES: Record<string, string> = {
  Mythic: "text-magenta neon-text-magenta",
  Diamond: "text-cyan",
  Platinum: "text-violet",
  Gold: "text-gold",
  Silver: "text-white/70",
  Bronze: "text-amber-500/80",
};

export function LeaderboardTable({
  users,
  highlight,
}: {
  users: UserRecord[];
  highlight?: string;
}) {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="grid grid-cols-[60px_1fr_100px_100px_100px] px-6 py-3 border-b border-white/5 text-[10px] font-mono uppercase tracking-widest text-white/40">
        <span>#</span>
        <span>Player</span>
        <span className="text-right">Rank</span>
        <span className="text-right">W/L</span>
        <span className="text-right">XP</span>
      </div>
      <ul>
        {users.map((u, i) => {
          const isHL = highlight === u.id;
          const rankStyle = RANK_STYLES[u.rank] ?? "text-white/80";
          return (
            <li
              key={u.id}
              className={`grid grid-cols-[60px_1fr_100px_100px_100px] items-center px-6 py-4 border-b border-white/5 transition-colors ${
                isHL ? "bg-violet/10" : "hover:bg-white/[0.02]"
              }`}
            >
              <span className={`font-display font-bold ${i < 3 ? "text-gold neon-text" : "text-white/40"}`}>
                {i === 0 ? "①" : i === 1 ? "②" : i === 2 ? "③" : i + 1}
              </span>
              <span className="flex items-center gap-3 min-w-0">
                <span className="h-9 w-9 shrink-0 rounded-lg bg-gradient-to-br from-violet to-magenta flex items-center justify-center font-display font-bold">
                  {u.username.slice(0, 1).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{u.username}{isHL && <span className="ml-2 text-cyan text-xs">(you)</span>}</span>
                  <span className="block text-[11px] text-white/40 font-mono">LVL {u.level}</span>
                </span>
              </span>
              <span className={`text-right font-display font-semibold ${rankStyle}`}>{u.rank}</span>
              <span className="text-right text-sm text-white/70 font-mono">
                {u.wins}/<span className="text-white/40">{u.losses}</span>
              </span>
              <span className="text-right text-sm font-mono text-cyan">
                {u.xp.toLocaleString()}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
