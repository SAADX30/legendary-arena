import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { HeroBackground } from "@/components/HeroBackground";
import { GameCard } from "@/components/GameCard";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { GAMES } from "@/lib/games";
import { getLeaderboard } from "@/lib/users";
import { LIVE_STREAMS, NEWS, NEWS_TAG_STYLES, PROS } from "@/lib/news";
import { TOURNAMENTS } from "@/lib/tournaments";

export default async function HomePage() {
  const top = getLeaderboard(5);

  return (
    <>
      <NavBar variant="public" />

      {/* HERO */}
      <section className="relative isolate pt-24 pb-32">
        <HeroBackground />
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-white/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Season 9 · The Eternal Tournament is live
          </div>

          <h1 className="mt-8 font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[0.95]">
            <span className="block neon-text">WHERE</span>
            <span className="block bg-gradient-to-r from-cyan via-violet to-magenta bg-clip-text text-transparent">
              LEGENDS
            </span>
            <span className="block neon-text-magenta">RISE</span>
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Drop into <span className="text-cyan">epic</span> matches, climb the global ranks, and forge a name the
            servers won&apos;t forget. The Arena never sleeps.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup" className="btn-primary text-base px-8 py-3.5">
              <span>Begin your journey</span>
              <span aria-hidden>→</span>
            </Link>
            <Link href="/login" className="btn-ghost text-base px-8 py-3.5">
              I have an account
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <StatTile value="184K+" label="Active warriors" />
            <StatTile value="2.4M" label="Matches today" />
            <StatTile value="$1.2M" label="Prize pool" />
            <StatTile value="99.99%" label="Uptime" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="The Arena Advantage"
            title="Engineered for legends"
            subtitle="Every match, every kill, every drop — built on a competitive backbone trusted by millions of pros."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon="⚔️"
              title="Real-time combat"
              body="Sub-20ms global matchmaking. No lag, no mercy."
              accent="cyan"
            />
            <FeatureCard
              icon="🏆"
              title="World tournaments"
              body="Daily, weekly, and seasonal cups with real prize pools."
              accent="gold"
            />
            <FeatureCard
              icon="📊"
              title="Deep stats"
              body="Track your KDA, heatmaps, and rank delta after every match."
              accent="violet"
            />
            <FeatureCard
              icon="💎"
              title="Legendary loot"
              body="Earn skins, charms, and titles only the bold can wield."
              accent="magenta"
            />
          </div>
        </div>
      </section>

      {/* GAMES */}
      <section id="games" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="The Roster"
            title="Six worlds. Infinite glory."
            subtitle="From neon-lit shootouts to dark-fantasy raids — pick your battlefield."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GAMES.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </div>
      </section>

      {/* TOURNAMENTS */}
      <section id="tournaments" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Compete for glory"
            title="$1.7M in active prize pools"
            subtitle="From open qualifiers to invitational finals — every cup is your shot at the wall of legends."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOURNAMENTS.slice(0, 3).map((t) => (
              <div key={t.id} className="glass rounded-2xl p-6 border border-white/5 overflow-hidden relative">
                <div className="absolute -top-20 -right-16 h-48 w-48 rounded-full bg-violet/30 blur-3xl opacity-70" />
                <div className="relative flex items-start justify-between">
                  <span className="text-5xl drop-shadow-[0_0_20px_rgba(217,70,239,0.5)]">{t.emoji}</span>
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
                <h3 className="relative mt-4 font-display text-xl font-bold tracking-tight">{t.name}</h3>
                <p className="relative mt-1 text-xs font-mono uppercase tracking-widest text-cyan">{t.game}</p>
                <div className="relative mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Prize</p>
                    <p className="font-display font-bold text-gold text-lg">{t.prize}</p>
                  </div>
                  <p className="text-xs text-white/50 text-right max-w-[140px]">{t.startsAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPORTS / STREAMS */}
      <section id="esports" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Live now · Watch the pros"
            title="The arena never sleeps"
            subtitle="Top streamers and pro teams battle in real time. Tap in and learn from the best."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LIVE_STREAMS.map((s) => {
              const accent =
                s.accent === "cyan"
                  ? "from-cyan/40 to-violet/10"
                  : s.accent === "violet"
                  ? "from-violet/40 to-magenta/10"
                  : s.accent === "magenta"
                  ? "from-magenta/40 to-violet/10"
                  : "from-gold/40 to-magenta/10";
              return (
                <div key={s.id} className="group glass rounded-2xl overflow-hidden">
                  <div className={`relative aspect-video bg-gradient-to-br ${accent} grid place-items-center`}>
                    <span className="text-7xl drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] animate-float">{s.emoji}</span>
                    <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full bg-rose-500 text-white">
                      ● LIVE
                    </span>
                    <span className="absolute bottom-3 right-3 text-[10px] font-mono px-2 py-1 rounded-full bg-black/60 text-white">
                      {s.viewers.toLocaleString()} watching
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium truncate">{s.title}</p>
                    <p className="text-xs text-white/50 mt-0.5">
                      <span className="text-cyan">{s.streamer}</span> · {s.game}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold mb-6 text-center">All-time earnings · Pro Leaderboard</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PROS.map((p, i) => (
                <div key={p.name} className="glass rounded-2xl p-5 flex items-center gap-4">
                  <span className="text-4xl">{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gold">#{i + 1}</p>
                    <p className="font-display font-bold truncate">{p.name}</p>
                    <p className="text-xs text-white/50 truncate">{p.team} · {p.game}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Earnings</p>
                    <p className="font-display font-bold text-cyan">{p.earnings}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWS PREVIEW */}
      <section id="news" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="Dispatches"
            title="Latest from the dev team"
            subtitle="Patch notes, esports recaps, and stories from inside the studio."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {NEWS.slice(0, 3).map((n) => (
              <Link key={n.id} href={`/news/${n.id}`} className="group">
                <div className="glass rounded-2xl p-6 h-full overflow-hidden">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                    <span className={`px-2 py-0.5 rounded-full border ${NEWS_TAG_STYLES[n.tag]}`}>{n.tag}</span>
                    <span>{n.date}</span>
                  </div>
                  <div className="my-5 text-5xl">{n.emoji}</div>
                  <h3 className="font-display text-xl font-bold group-hover:text-cyan transition-colors">{n.title}</h3>
                  <p className="mt-2 text-sm text-white/60">{n.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/news" className="btn-ghost px-7 py-3">All dispatches →</Link>
          </div>
        </div>
      </section>

      {/* LEADERBOARD */}
      <section id="leaderboard" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            kicker="The Hall of Champions"
            title="Top of the food chain"
            subtitle="Live global rankings. Think you can topple them?"
          />
          <div className="mt-14 max-w-4xl mx-auto">
            <LeaderboardTable users={top} />
            <div className="mt-8 text-center">
              <Link href="/signup" className="btn-primary px-7 py-3">
                Climb the ranks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            kicker="Real talk"
            title="Frequently asked"
            subtitle="The short answers to what every new warrior wants to know."
          />
          <div className="mt-14 space-y-3">
            {[
              {
                q: "Is Legendary Arena really free?",
                a: "Yes. Every game, every mode, and every ranked match is free. Cosmetics and battle passes are optional and never affect gameplay.",
              },
              {
                q: "Can I play with friends across platforms?",
                a: "Cross-play is enabled for all titles on PC, console, and mobile (where supported). Cross-progression keeps your XP and unlocks synced.",
              },
              {
                q: "How does ranked matchmaking work?",
                a: "We use a graph-based MMR that pairs you within a tight skill window. Most ranked queues resolve in under 14 seconds during prime hours.",
              },
              {
                q: "Do you have anti-cheat?",
                a: "Yes — a server-side behavior model plus kernel-level on-device detection. We action accounts within 24 hours and refund affected ranked games.",
              },
              {
                q: "Where are the servers?",
                a: "30+ data centers across NA, SA, EU, MENA, APAC, and Oceania. We add capacity as regions grow.",
              },
            ].map((f) => (
              <details key={f.q} className="group glass rounded-2xl px-6 py-5 cursor-pointer">
                <summary className="list-none flex items-center justify-between gap-4 font-display text-lg font-bold">
                  <span>{f.q}</span>
                  <span className="text-cyan text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-white/65 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-center text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 mb-8">
            Powered by the best in the game
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
            {[
              "VOIDNET",
              "NEXUS·GG",
              "HYPERLINK",
              "AETHER GAMES",
              "PIXELFORGE",
              "QUANTUM AUDIO",
              "MIRAGE FX",
            ].map((p) => (
              <span
                key={p}
                className="font-display font-bold tracking-[0.25em] text-sm text-white/50 hover:text-cyan transition-colors"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative gradient-border rounded-3xl p-10 sm:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet/15 via-black to-magenta/15" />
            <div className="absolute inset-0 -z-10 bg-grid opacity-60" />
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
              <span className="neon-text">Your throne</span>{" "}
              <span className="text-white/70">is waiting.</span>
            </h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Create your callsign and step into the Arena. The first 10,000 warriors of Season 9 receive an exclusive
              founder&apos;s skin.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/signup" className="btn-primary px-8 py-3.5">
                Claim my spot
              </Link>
              <Link href="/#games" className="btn-ghost px-8 py-3.5">
                Browse games
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-xl px-4 py-4">
      <div className="font-display text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan to-magenta bg-clip-text text-transparent">
        {value}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-widest font-mono text-white/50">
        {label}
      </div>
    </div>
  );
}

function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight">{title}</h2>
      <p className="mt-4 text-white/60">{subtitle}</p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  body,
  accent,
}: {
  icon: string;
  title: string;
  body: string;
  accent: "cyan" | "violet" | "magenta" | "gold";
}) {
  const accentClass =
    accent === "cyan"
      ? "from-cyan/30"
      : accent === "violet"
      ? "from-violet/30"
      : accent === "magenta"
      ? "from-magenta/30"
      : "from-gold/30";
  return (
    <div className="group relative glass rounded-2xl p-6 overflow-hidden transition hover:-translate-y-1">
      <div
        className={`absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${accentClass} to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition`}
      />
      <div className="relative">
        <div className="text-3xl mb-4">{icon}</div>
        <h3 className="font-display font-bold text-lg">{title}</h3>
        <p className="mt-2 text-sm text-white/60">{body}</p>
      </div>
    </div>
  );
}
