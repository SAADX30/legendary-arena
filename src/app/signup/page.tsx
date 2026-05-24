import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { SignupForm } from "@/components/SignupForm";
import { HeroBackground } from "@/components/HeroBackground";
import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";

export const metadata = {
  title: "Forge Your Legend — Legendary Arena",
};

export default async function SignupPage() {
  const session = await getSession();
  if (session && getUserById(session.userId)) redirect("/arena");

  return (
    <div className="relative flex-1 grid lg:grid-cols-2">
      <HeroBackground />

      {/* Left: pitch */}
      <aside className="hidden lg:flex relative flex-col justify-between p-12 border-r border-white/5 bg-black/40">
        <Logo size="lg" />
        <div className="space-y-8">
          <h2 className="font-display text-5xl font-black leading-tight">
            <span className="neon-text">Forge</span> a name
            <br />
            the void <span className="neon-text-magenta">remembers.</span>
          </h2>
          <p className="text-white/60 max-w-md">
            Create your callsign in 30 seconds. Drop into your first match. Climb the rank that matters.
          </p>
          <ul className="space-y-3">
            {[
              "Free to play, always",
              "6 legendary game modes",
              "Cross-platform with friends",
              "Season 9 founder skin included",
            ].map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-white/80">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-magenta text-black font-bold text-xs">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs font-mono uppercase tracking-widest text-white/30">
          <span className="text-cyan">●</span> 184,302 warriors online
        </p>
      </aside>

      {/* Right: form */}
      <main className="relative flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <Logo />
          </div>
          <div className="glass rounded-2xl p-8 gradient-border">
            <h1 className="font-display text-3xl font-bold tracking-tight neon-text">
              Create your callsign
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Your legend begins now.
            </p>
            <div className="mt-8">
              <SignupForm />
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
