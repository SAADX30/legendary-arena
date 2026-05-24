import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/LoginForm";
import { HeroBackground } from "@/components/HeroBackground";
import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";

export const metadata = {
  title: "Resume the Hunt — Legendary Arena",
};

export default async function LoginPage() {
  const session = await getSession();
  if (session && getUserById(session.userId)) redirect("/arena");

  return (
    <div className="relative flex-1 grid lg:grid-cols-2">
      <HeroBackground />

      <aside className="hidden lg:flex relative flex-col justify-between p-12 border-r border-white/5 bg-black/40">
        <Logo size="lg" />
        <div className="space-y-8">
          <h2 className="font-display text-5xl font-black leading-tight">
            Welcome <span className="neon-text">back,</span>
            <br />
            <span className="neon-text-magenta">warrior.</span>
          </h2>
          <p className="text-white/60 max-w-md">
            The Arena missed you. Your rank is waiting. Your squad is queueing. Drop in.
          </p>
          <div className="glass rounded-xl p-5 max-w-sm">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan mb-2">Live now</p>
            <p className="text-sm text-white/80">
              <span className="text-magenta font-display font-bold">Season 9</span> · Eternal Tournament
            </p>
            <p className="text-xs text-white/40 mt-1">Ends in 14d 03h 22m</p>
          </div>
        </div>
        <p className="text-xs font-mono uppercase tracking-widest text-white/30">
          <span className="text-cyan">●</span> 184,302 warriors online
        </p>
      </aside>

      <main className="relative flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo />
          </div>
          <div className="glass rounded-2xl p-8 gradient-border">
            <h1 className="font-display text-3xl font-bold tracking-tight neon-text">
              Resume the hunt
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Sign in to continue your legend.
            </p>
            <div className="mt-8">
              <LoginForm />
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-white/40">
            <Link href="/" className="hover:text-cyan">← Back to home</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
