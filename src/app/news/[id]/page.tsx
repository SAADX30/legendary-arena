import Link from "next/link";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { HeroBackground } from "@/components/HeroBackground";
import { getNewsBySlug, NEWS, NEWS_TAG_STYLES } from "@/lib/news";

export function generateStaticParams() {
  return NEWS.map((n) => ({ id: n.id }));
}

export default async function NewsItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getNewsBySlug(id);
  if (!item) notFound();

  return (
    <>
      <NavBar variant="public" />
      <main className="relative">
        <HeroBackground />
        <article className="mx-auto max-w-3xl px-6 pt-12 pb-16">
          <Link href="/news" className="text-xs font-mono uppercase tracking-widest text-white/50 hover:text-cyan">
            ← Back to news
          </Link>

          <div className="mt-8 flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-white/50">
            <span className={`px-2 py-0.5 rounded-full border ${NEWS_TAG_STYLES[item.tag]}`}>{item.tag}</span>
            <span>{item.date}</span>
            <span>· {item.readTime} read</span>
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-black tracking-tight neon-text">
            {item.title}
          </h1>

          <div className="mt-8 glass rounded-3xl aspect-[2/1] grid place-items-center text-9xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet/30 via-black to-magenta/30" />
            <span className="relative drop-shadow-[0_0_40px_rgba(217,70,239,0.7)] animate-float">{item.emoji}</span>
          </div>

          <p className="mt-8 text-lg text-white/80 leading-relaxed">{item.excerpt}</p>
          <p className="mt-6 text-white/65 leading-relaxed">{item.body}</p>
          <p className="mt-6 text-white/65 leading-relaxed">
            Stay tuned for more dispatches from the Arena. As always, full patch details land on our public-facing dev
            blog and inside the in-game changelog.
          </p>

          <div className="mt-12 flex items-center justify-between">
            <Link href="/news" className="btn-ghost px-6 py-2.5">
              ← All news
            </Link>
            <Link href="/signup" className="btn-primary px-6 py-2.5">
              Drop in
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
