export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  tag: "Patch" | "Esports" | "Event" | "Dev Blog" | "Store";
  date: string;
  readTime: string;
  emoji: string;
};

export const NEWS: NewsItem[] = [
  {
    id: "9-4-patch",
    title: "Patch 9.4 — The Eclipse Update",
    excerpt: "Three new maps, full ranked overhaul, and the long-awaited Replay 2.0 — drop into the deepest patch of Season 9.",
    body: "Patch 9.4 reshapes ranked play. We've rebuilt MMR from the ground up, added three new battleground maps (Twilight Spire, Glass Sea, Wreckage), and rolled out Replay 2.0 with multi-angle clip export.",
    tag: "Patch",
    date: "2 hours ago",
    readTime: "8 min",
    emoji: "🌙",
  },
  {
    id: "eternal-9-finals",
    title: "Eternal Tournament Finals: $1.2M up for grabs",
    excerpt: "The Final 16 is set. The bracket is brutal. Predict the champion to earn an animated banner.",
    body: "We've never seen a tighter Top 16. Apex Crows look unstoppable but Glitch Witch's solo run from open qualifiers has the entire community holding its breath.",
    tag: "Esports",
    date: "Yesterday",
    readTime: "5 min",
    emoji: "🏆",
  },
  {
    id: "void-reaper-drop",
    title: "Void Reaper — Mythic skin now available",
    excerpt: "Cloaked in negative-space, the Void Reaper transforms with every kill streak. Limited to 14 days.",
    body: "Void Reaper introduces a new Mythic-tier skin system: kill streaks visually evolve your character mid-match. Pick it up in the Store before the next eclipse.",
    tag: "Store",
    date: "3 days ago",
    readTime: "3 min",
    emoji: "💀",
  },
  {
    id: "matchmaking-deep-dive",
    title: "Dev Blog · How we cut matchmaking from 42s to 14s",
    excerpt: "An honest look at the matchmaking rewrite, the bugs that nearly shipped, and what we're tackling next.",
    body: "Our new graph-based matchmaker now resolves 99th percentile queues in 14 seconds — down from 42. We dig into the architecture and the spectacular near-miss we had on launch day.",
    tag: "Dev Blog",
    date: "4 days ago",
    readTime: "12 min",
    emoji: "⚙️",
  },
  {
    id: "lunar-event",
    title: "Lunar Festival: 14 days of light",
    excerpt: "A limited LTM, double XP weekends, and exclusive paper-dragon emote rewards.",
    body: "Lunar Festival kicks off next week with a brand new 4v4 LTM, weekend double-XP, and a free emote chain for active warriors.",
    tag: "Event",
    date: "1 week ago",
    readTime: "4 min",
    emoji: "🏮",
  },
];

export function getNewsBySlug(id: string): NewsItem | undefined {
  return NEWS.find((n) => n.id === id);
}

export const NEWS_TAG_STYLES: Record<NewsItem["tag"], string> = {
  Patch: "text-cyan border-cyan/40 bg-cyan/5",
  Esports: "text-gold border-gold/40 bg-gold/5",
  Event: "text-magenta border-magenta/40 bg-magenta/5",
  "Dev Blog": "text-violet border-violet/40 bg-violet/5",
  Store: "text-emerald-300 border-emerald-400/40 bg-emerald-400/5",
};

export type Stream = {
  id: string;
  streamer: string;
  title: string;
  game: string;
  viewers: number;
  emoji: string;
  accent: "cyan" | "violet" | "magenta" | "gold";
};

export const LIVE_STREAMS: Stream[] = [
  { id: "s1", streamer: "ShadowReaper", title: "Mythic Push · Top 100 EU", game: "Cyber Clash", viewers: 28412, emoji: "⚡", accent: "cyan" },
  { id: "s2", streamer: "PixelWolf", title: "Co-op raid · Ancient Wyrm attempt", game: "Shadow Realm", viewers: 18230, emoji: "🐉", accent: "magenta" },
  { id: "s3", streamer: "NeonSamurai", title: "1v1 me · viewer challenge", game: "Cyber Clash", viewers: 11402, emoji: "⚔️", accent: "violet" },
  { id: "s4", streamer: "GlitchWitch", title: "Speedrun world record attempt", game: "Void Runners", viewers: 9112, emoji: "🛸", accent: "gold" },
];

export type Pro = {
  name: string;
  team: string;
  game: string;
  earnings: string;
  emoji: string;
};

export const PROS: Pro[] = [
  { name: "Apex.Reign", team: "Apex Crows", game: "Cyber Clash", earnings: "$842K", emoji: "👑" },
  { name: "ShadowReaper", team: "Shadow Court", game: "Cyber Clash", earnings: "$614K", emoji: "💀" },
  { name: "Quantum.Z", team: "Quantum Drift", game: "Void Runners", earnings: "$398K", emoji: "🛸" },
  { name: "Vanta.Ko", team: "Vanta", game: "Shadow Realm", earnings: "$291K", emoji: "🗡️" },
];
