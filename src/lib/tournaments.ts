export type Tournament = {
  id: string;
  name: string;
  game: string;
  status: "Live" | "Upcoming" | "Registration Open";
  prize: string;
  participants: number;
  maxParticipants: number;
  format: string;
  startsAt: string;
  emoji: string;
  accent: "cyan" | "violet" | "magenta" | "gold";
};

export const TOURNAMENTS: Tournament[] = [
  {
    id: "eternal-9",
    name: "Eternal Tournament — Season 9",
    game: "All games",
    status: "Live",
    prize: "$1,200,000",
    participants: 8124,
    maxParticipants: 16384,
    format: "Double Elimination",
    startsAt: "Live now · Ends in 14d 03h",
    emoji: "👑",
    accent: "magenta",
  },
  {
    id: "cyber-cup",
    name: "Cyber Cup VIII",
    game: "Cyber Clash",
    status: "Live",
    prize: "$250,000",
    participants: 2048,
    maxParticipants: 2048,
    format: "Bo3 Swiss → Bo5 Single Elim",
    startsAt: "Live · Final 4 set",
    emoji: "⚡",
    accent: "cyan",
  },
  {
    id: "void-grand-prix",
    name: "Void Grand Prix",
    game: "Void Runners",
    status: "Upcoming",
    prize: "$80,000",
    participants: 312,
    maxParticipants: 512,
    format: "Time Trial · Top 64 finals",
    startsAt: "Starts in 2d 14h",
    emoji: "🛸",
    accent: "violet",
  },
  {
    id: "shadow-trials",
    name: "Trials of the Abyss",
    game: "Shadow Realm",
    status: "Registration Open",
    prize: "$150,000 + Mythic Skin",
    participants: 1142,
    maxParticipants: 4096,
    format: "Co-op Raid Speedrun",
    startsAt: "Starts in 6d 02h",
    emoji: "🗡️",
    accent: "gold",
  },
  {
    id: "titan-arena",
    name: "Titan Arena Open",
    game: "Titan Fall III",
    status: "Upcoming",
    prize: "$60,000",
    participants: 480,
    maxParticipants: 1024,
    format: "6v6 Group Stage",
    startsAt: "Starts in 9d 22h",
    emoji: "🤖",
    accent: "cyan",
  },
];

export type BracketTeam = {
  name: string;
  score: number;
  winner?: boolean;
  seed: number;
};

export type BracketMatch = {
  id: string;
  team1: BracketTeam;
  team2: BracketTeam;
  status: "live" | "scheduled" | "final";
  time?: string;
};

export const CYBER_CUP_BRACKET: { round: string; matches: BracketMatch[] }[] = [
  {
    round: "Quarter-Finals",
    matches: [
      { id: "qf1", status: "final", team1: { name: "Apex Crows", score: 3, winner: true, seed: 1 }, team2: { name: "Iron Phantoms", score: 1, seed: 8 } },
      { id: "qf2", status: "final", team1: { name: "Neon Wolves", score: 0, seed: 4 }, team2: { name: "Quantum Drift", score: 3, winner: true, seed: 5 } },
      { id: "qf3", status: "final", team1: { name: "Shadow Court", score: 3, winner: true, seed: 2 }, team2: { name: "Glass Cannons", score: 2, seed: 7 } },
      { id: "qf4", status: "final", team1: { name: "Vanta", score: 2, seed: 3 }, team2: { name: "MIRAGE", score: 3, winner: true, seed: 6 } },
    ],
  },
  {
    round: "Semi-Finals",
    matches: [
      { id: "sf1", status: "live", team1: { name: "Apex Crows", score: 2, seed: 1 }, team2: { name: "Quantum Drift", score: 2, seed: 5 }, time: "LIVE · Map 5" },
      { id: "sf2", status: "scheduled", team1: { name: "Shadow Court", score: 0, seed: 2 }, team2: { name: "MIRAGE", score: 0, seed: 6 }, time: "Today 21:00 UTC" },
    ],
  },
  {
    round: "Grand Final",
    matches: [
      { id: "gf", status: "scheduled", team1: { name: "TBD", score: 0, seed: 0 }, team2: { name: "TBD", score: 0, seed: 0 }, time: "Tomorrow 20:00 UTC" },
    ],
  },
];

export function getTournament(id: string): Tournament | undefined {
  return TOURNAMENTS.find((t) => t.id === id);
}
