export type Achievement = {
  id: string;
  title: string;
  description: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
  emoji: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first-blood", title: "First Blood", description: "Win your first match in the Arena.", rarity: "Common", emoji: "🩸" },
  { id: "sharpshooter", title: "Sharpshooter", description: "Land 1,000 headshots across all games.", rarity: "Rare", emoji: "🎯" },
  { id: "100-wins", title: "Centurion", description: "Reach 100 total wins.", rarity: "Rare", emoji: "💯" },
  { id: "unstoppable", title: "Unstoppable", description: "Win 10 ranked matches in a row.", rarity: "Epic", emoji: "🔥" },
  { id: "tournament-champion", title: "Champion", description: "Win a season tournament.", rarity: "Legendary", emoji: "🏆" },
  { id: "mythic-tier", title: "Mythic Ascended", description: "Reach the Mythic rank.", rarity: "Mythic", emoji: "👑" },
  { id: "speed-demon", title: "Speed Demon", description: "Finish 1st in 50 Void Runners races.", rarity: "Epic", emoji: "🛸" },
  { id: "dragon-slayer", title: "Dragon Slayer", description: "Defeat the Ancient Wyrm in Shadow Realm.", rarity: "Legendary", emoji: "🐉" },
  { id: "social", title: "Squad Goals", description: "Add 10 friends to your squad.", rarity: "Common", emoji: "🤝" },
];

export const RARITY_STYLES: Record<Achievement["rarity"], { ring: string; text: string; bg: string }> = {
  Common: { ring: "ring-white/20", text: "text-white/70", bg: "from-white/5 to-white/[0.02]" },
  Rare: { ring: "ring-cyan/40", text: "text-cyan", bg: "from-cyan/15 to-violet/5" },
  Epic: { ring: "ring-violet/50", text: "text-violet", bg: "from-violet/20 to-magenta/5" },
  Legendary: { ring: "ring-gold/60", text: "text-gold", bg: "from-gold/20 to-magenta/5" },
  Mythic: { ring: "ring-magenta/70", text: "text-magenta", bg: "from-magenta/25 to-violet/10" },
};

export function getAchievement(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find((a) => a.id === id);
}
