import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { HeroBackground } from "@/components/HeroBackground";
import { NEWS, NEWS_TAG_STYLES } from "@/lib/news";

export const metadata = {
  title: "News & Patch Notes — Legendary Arena",
};

export default function NewsPage() {
  const [hero, ...rest] = NEWS;
  return (
    <>
      <NavBar variant="public" />
      <main className="relative">
        <HeroBackground />
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan/80">Dispatches from the Arena</p>
          <h1 className="mt-2 font-display text-5xl font-black tracking-tight neon-text">News</h1>

          {/* Hero post */}
          <Link href={`/news/${hero.id}`} className="block mt-10 group">
            <div className="glass rounded-3xl p-8 sm:p-10 overflow-hidden relative">
              <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-violet/20 blur-3xl" />
              <div className="relative flex flex-wrap items-start gap-8">
                <div className="text-7xl drop-shadow-[0_0_30px_rgba(217,70,239,0.6)]">{hero.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-white/50">
                    <span className={`px-2 py-0.5 rounded-full border ${NEWS_TAG_STYLES[hero.tag]}`}>{hero.tag}</span>
                    <span>{hero.date}</span>
                    <span>· {hero.readTime} read</span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight group-hover:text-cyan transition-colors">
                    {hero.title}
                  </h2>
                  <p className="mt-3 text-white/70 max-w-2xl">{hero.excerpt}</p>
                  <p className="mt-5 text-sm text-cyan font-mono uppercase tracking-widest">Read full story →</p>
                </div>
              </div>
            </div>
          </Link>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {rest.map((n) => (
              <Link key={n.id} href={`/news/${n.id}`} className="group">
                <div className="glass rounded-2xl p-6 h-full overflow-hidden">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl shrink-0">{n.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/50">
                        <span className={`px-2 py-0.5 rounded-full border ${NEWS_TAG_STYLES[n.tag]}`}>{n.tag}</span>
                        <span>{n.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold group-hover:text-cyan transition-colors">
                        {n.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/60">{n.excerpt}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
