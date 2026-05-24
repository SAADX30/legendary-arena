export type Game = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  genre: string;
  players: string;
  rating: number;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  emoji: string;
  accent: "cyan" | "violet" | "magenta" | "gold" | "emerald" | "rose";
  status: "Live" | "Beta" | "Coming Soon";
};

export const GAMES: Game[] = [
  {
    slug: "cyber-clash",
    title: "Cyber Clash",
    tagline: "Hack. Fight. Dominate.",
    description: "A neon-drenched 5v5 arena shooter where reflexes and netrunning combine. Climb the corporate ladder, one kill at a time.",
    genre: "Tactical FPS",
    players: "5v5",
    rating: 4.8,
    difficulty: "Hard",
    emoji: "⚡",
    accent: "cyan",
    status: "Live",
  },
  {
    slug: "void-runners",
    title: "Void Runners",
    tagline: "Outrun the dark.",
    description: "High-octane interstellar racing through collapsing wormholes. One mistake and you're cosmic dust.",
    genre: "Racing",
    players: "1-12",
    rating: 4.6,
    difficulty: "Medium",
    emoji: "🛸",
    accent: "violet",
    status: "Live",
  },
  {
    slug: "shadow-realm",
    title: "Shadow Realm",
    tagline: "Conquer the abyss.",
    description: "A dark fantasy MMORPG. Forge legendary weapons, hunt mythic beasts, and rewrite the fate of the realm.",
    genre: "MMORPG",
    players: "MMO",
    rating: 4.9,
    difficulty: "Insane",
    emoji: "🗡️",
    accent: "magenta",
    status: "Live",
  },
  {
    slug: "titan-fall-3",
    title: "Titan Fall III",
    tagline: "Move fast. Stand together.",
    description: "Pilot, jumpkick, and call down your titan in this fast-paced mech FPS. Wallrunning encouraged.",
    genre: "Mech FPS",
    players: "6v6",
    rating: 4.7,
    difficulty: "Hard",
    emoji: "🤖",
    accent: "gold",
    status: "Live",
  },
  {
    slug: "arcane-tactics",
    title: "Arcane Tactics",
    tagline: "Outsmart the multiverse.",
    description: "Auto-battler chess with 60+ legendary champions. Compose, evolve, and crush your rivals.",
    genre: "Auto-battler",
    players: "8-player FFA",
    rating: 4.5,
    difficulty: "Medium",
    emoji: "♟️",
    accent: "emerald",
    status: "Beta",
  },
  {
    slug: "kingdom-siege",
    title: "Kingdom Siege",
    tagline: "Build empires. Burn cities.",
    description: "Real-time strategy with dynamic seasons, alliances, and devastating siege physics.",
    genre: "RTS",
    players: "1-8",
    rating: 4.4,
    difficulty: "Hard",
    emoji: "🏰",
    accent: "rose",
    status: "Coming Soon",
  },
];

export function getGameBySlug(slug: string): Game | null {
  return GAMES.find((g) => g.slug === slug) ?? null;
}

export type Quest = {
  id: string;
  title: string;
  description: string;
  reward: string;
  progress: number;
  total: number;
};

export const DAILY_QUESTS: Quest[] = [
  { id: "q1", title: "First Blood", description: "Win 3 matches today", reward: "+500 XP", progress: 1, total: 3 },
  { id: "q2", title: "Headhunter", description: "Land 25 headshots", reward: "+250 XP · Loot Crate", progress: 14, total: 25 },
  { id: "q3", title: "Squad Goals", description: "Play with a friend", reward: "+150 XP", progress: 0, total: 1 },
  { id: "q4", title: "Marathon", description: "Play for 60 minutes", reward: "+300 XP", progress: 22, total: 60 },
];

export type Match = {
  id: string;
  game: string;
  result: "Victory" | "Defeat";
  kda: string;
  duration: string;
  xp: number;
  when: string;
};

export const RECENT_MATCHES: Match[] = [
  { id: "m1", game: "Cyber Clash", result: "Victory", kda: "24/8/12", duration: "18:42", xp: 480, when: "5m ago" },
  { id: "m2", game: "Shadow Realm", result: "Victory", kda: "Boss slain", duration: "1:12:03", xp: 1200, when: "2h ago" },
  { id: "m3", game: "Void Runners", result: "Defeat", kda: "3rd place", duration: "07:18", xp: 90, when: "Yesterday" },
  { id: "m4", game: "Titan Fall III", result: "Victory", kda: "31/11/4", duration: "22:11", xp: 520, when: "Yesterday" },
];
