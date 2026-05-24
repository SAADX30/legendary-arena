import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Logo />
          <p className="text-white/50 text-sm max-w-sm">
            Legendary Arena is the home of competitive play. Real matches. Real glory. Real loot.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm tracking-widest uppercase text-white/70 mb-3">
            Play
          </h4>
          <ul className="space-y-2 text-sm text-white/50">
            <li><Link href="/#games" className="hover:text-cyan">Games</Link></li>
            <li><Link href="/#leaderboard" className="hover:text-cyan">Leaderboard</Link></li>
            <li><Link href="/signup" className="hover:text-cyan">Create account</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm tracking-widest uppercase text-white/70 mb-3">
            Arena
          </h4>
          <ul className="space-y-2 text-sm text-white/50">
            <li><Link href="/#features" className="hover:text-cyan">Features</Link></li>
            <li><Link href="/login" className="hover:text-cyan">Log in</Link></li>
            <li><a href="#" className="hover:text-cyan">Support</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Legendary Arena. Forged in the void.</p>
          <p className="font-mono uppercase tracking-widest text-[10px]">
            <span className="text-cyan">●</span> Servers online · 184,302 players in-arena
          </p>
        </div>
      </div>
    </footer>
  );
}
