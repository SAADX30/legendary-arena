import { getSession } from "@/lib/session";
import { getAllUsers, getUserById } from "@/lib/users";
import { HeroBackground } from "@/components/HeroBackground";

const RANK_STYLES: Record<string, string> = {
  Mythic: "text-magenta",
  Diamond: "text-cyan",
  Platinum: "text-violet",
  Gold: "text-gold",
  Silver: "text-white/70",
  Bronze: "text-amber-500/80",
};

export default async function SquadPage() {
  const session = (await getSession())!;
  const user = getUserById(session.userId);
  const friends = user?.friends.map((id) => getUserById(id)).filter(Boolean) ?? [];
  const suggested = getAllUsers().filter((u) => u.id !== user?.id && !user?.friends.includes(u.id)).slice(0, 4);

  // Mock online status
  const isOnline = (idx: number) => idx % 3 !== 1;
  const activity = ["In Cyber Clash", "Idle in lobby", "In Shadow Realm raid", "Watching the bracket"];

  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-violet/80">Your inner circle</p>
        <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">Squad</h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          The warriors you queue with. Invite a friend to your party or recruit a new ally below.
        </p>

        {/* Stats */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Pill label="Friends" value={friends.length.toString()} color="text-cyan" />
          <Pill label="Online now" value={Math.floor(friends.length * 0.66).toString()} color="text-emerald-300" />
          <Pill label="Pending invites" value="2" color="text-magenta" />
        </div>

        {/* Friends */}
        <div className="mt-10">
          <h2 className="font-display text-2xl font-bold mb-5">Friends</h2>
          {friends.length === 0 ? (
            <div className="glass rounded-2xl p-10 text-center text-white/50">
              No friends yet. Recruit allies below.
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {friends.map((f, i) => {
                if (!f) return null;
                const online = isOnline(i);
                return (
                  <li
                    key={f.id}
                    className="flex items-center gap-4 glass rounded-2xl p-4"
                  >
                    <div className="relative shrink-0">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan via-violet to-magenta flex items-center justify-center font-display font-bold">
                        {f.username.slice(0, 1).toUpperCase()}
                      </div>
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-black ${
                          online ? "bg-emerald-400" : "bg-white/30"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{f.username}</p>
                      <p className="text-xs text-white/50 truncate">
                        {online ? activity[i % activity.length] : "Offline"}
                      </p>
                      <p className={`text-[10px] font-mono uppercase tracking-widest mt-0.5 ${RANK_STYLES[f.rank] ?? "text-white/50"}`}>
                        {f.rank} · LVL {f.level}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button className="text-[11px] font-mono uppercase tracking-wider rounded-full border border-cyan/40 bg-cyan/5 hover:bg-cyan/10 text-cyan px-3 py-1 transition">
                        Invite
                      </button>
                      <button className="text-[11px] font-mono uppercase tracking-wider rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/5 text-white/60 px-3 py-1 transition">
                        Message
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Suggested */}
        {suggested.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold mb-5">Recruit allies</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {suggested.map((u) => (
                <li key={u.id} className="glass rounded-2xl p-4 text-center">
                  <div className="mx-auto h-14 w-14 rounded-xl bg-gradient-to-br from-violet to-magenta flex items-center justify-center font-display font-bold text-lg">
                    {u.username.slice(0, 1).toUpperCase()}
                  </div>
                  <p className="mt-3 font-medium truncate">{u.username}</p>
                  <p className={`text-[10px] font-mono uppercase tracking-widest mt-0.5 ${RANK_STYLES[u.rank] ?? "text-white/50"}`}>
                    {u.rank}
                  </p>
                  <button className="mt-3 w-full text-[11px] font-mono uppercase tracking-wider rounded-full border border-cyan/40 bg-cyan/5 hover:bg-cyan/10 text-cyan px-3 py-1.5 transition">
                    + Add friend
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}

function Pill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="glass rounded-2xl px-5 py-4 flex items-center justify-between">
      <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</p>
      <p className={`font-display text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
