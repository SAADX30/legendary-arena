import Link from "next/link";
import { Logo } from "./Logo";
import { getSession } from "@/lib/session";
import { getUserById } from "@/lib/users";
import { logoutAction } from "@/lib/auth-actions";
import { NotificationsButton } from "./NotificationsButton";

const ARENA_LINKS = [
  { href: "/arena", label: "Dashboard" },
  { href: "/arena/games", label: "Games" },
  { href: "/arena/tournaments", label: "Tournaments" },
  { href: "/arena/store", label: "Store" },
  { href: "/arena/leaderboard", label: "Leaderboard" },
  { href: "/arena/squad", label: "Squad" },
];

const PUBLIC_LINKS = [
  { href: "/#games", label: "Games" },
  { href: "/#features", label: "Features" },
  { href: "/#esports", label: "Esports" },
  { href: "/news", label: "News" },
  { href: "/#leaderboard", label: "Leaderboard" },
];

export async function NavBar({ variant = "public" }: { variant?: "public" | "arena" }) {
  const session = await getSession();
  const user = session ? getUserById(session.userId) : null;
  const links = variant === "arena" ? ARENA_LINKS : PUBLIC_LINKS;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 -z-10 bg-black/50 backdrop-blur-xl border-b border-white/5" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/70">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-white transition-colors relative group whitespace-nowrap"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-cyan via-violet to-magenta scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <div className="hidden md:flex items-center gap-2 rounded-full bg-white/[0.03] border border-white/10 px-3 py-1.5 text-xs font-mono">
                <span title="Gold" className="flex items-center gap-1.5">
                  <span className="text-gold">◆</span>
                  <span className="text-white/90">{user.gold.toLocaleString()}</span>
                </span>
                <span className="text-white/15">·</span>
                <span title="Gems" className="flex items-center gap-1.5">
                  <span className="text-magenta">◇</span>
                  <span className="text-white/90">{user.gems.toLocaleString()}</span>
                </span>
              </div>
              <NotificationsButton />
              <Link href="/arena/profile" className="hidden sm:inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/5 hover:border-cyan/50 transition-colors px-3 py-1.5 text-sm">
                <span className="h-6 w-6 rounded-md bg-gradient-to-br from-cyan to-magenta flex items-center justify-center text-[10px] font-display font-bold">
                  {user.username.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden md:inline text-white/90">{user.username}</span>
              </Link>
              <form action={logoutAction} className="hidden sm:block">
                <button type="submit" className="btn-ghost text-xs py-1.5 px-3">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost text-sm py-2 px-4">
                Log in
              </Link>
              <Link href="/signup" className="btn-primary text-sm py-2 px-4">
                Enter Arena
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
