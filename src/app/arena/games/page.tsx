import { GAMES } from "@/lib/games";
import { GameCard } from "@/components/GameCard";
import { HeroBackground } from "@/components/HeroBackground";

export default function ArenaGamesPage() {
  return (
    <main className="relative">
      <HeroBackground />
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-16">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">The Roster</p>
        <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">
          Choose your battlefield
        </h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          Six legendary worlds. Each one demands a different kind of warrior. Drop in and discover yours.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((g) => (
            <GameCard key={g.slug} game={g} href={`/arena/games/${g.slug}`} />
          ))}
        </div>
      </section>
    </main>
  );
}
