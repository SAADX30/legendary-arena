export type StoreItem = {
  id: string;
  name: string;
  tagline: string;
  category: "Skin" | "Loot Crate" | "Emote" | "Banner" | "Bundle";
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
  game: string;
  emoji: string;
  priceGold: number | null;
  priceGems: number | null;
  hot?: boolean;
  newDrop?: boolean;
};

export const STORE_ITEMS: StoreItem[] = [
  {
    id: "skin-void-reaper",
    name: "Void Reaper",
    tagline: "Cloak of the unmade.",
    category: "Skin",
    rarity: "Mythic",
    game: "Shadow Realm",
    emoji: "💀",
    priceGold: null,
    priceGems: 1200,
    hot: true,
    newDrop: true,
  },
  {
    id: "skin-neon-blade",
    name: "Neon Blade",
    tagline: "Sliced from the future.",
    category: "Skin",
    rarity: "Legendary",
    game: "Cyber Clash",
    emoji: "⚡",
    priceGold: null,
    priceGems: 800,
    hot: true,
  },
  {
    id: "skin-celestial-titan",
    name: "Celestial Titan",
    tagline: "Forged in starlight.",
    category: "Skin",
    rarity: "Legendary",
    game: "Titan Fall III",
    emoji: "🌟",
    priceGold: null,
    priceGems: 950,
  },
  {
    id: "crate-mythic",
    name: "Mythic Crate",
    tagline: "Guaranteed Epic+ drop.",
    category: "Loot Crate",
    rarity: "Mythic",
    game: "All games",
    emoji: "🎁",
    priceGold: 2500,
    priceGems: 250,
    hot: true,
  },
  {
    id: "crate-arena",
    name: "Arena Crate",
    tagline: "Open and see your luck.",
    category: "Loot Crate",
    rarity: "Rare",
    game: "All games",
    emoji: "📦",
    priceGold: 800,
    priceGems: null,
  },
  {
    id: "emote-trash-talk",
    name: "Trash Talk",
    tagline: "Salt the wound.",
    category: "Emote",
    rarity: "Epic",
    game: "All games",
    emoji: "🗣️",
    priceGold: 1200,
    priceGems: null,
  },
  {
    id: "emote-throne",
    name: "Royal Throne",
    tagline: "Sit upon the fallen.",
    category: "Emote",
    rarity: "Legendary",
    game: "All games",
    emoji: "🪑",
    priceGold: null,
    priceGems: 600,
    newDrop: true,
  },
  {
    id: "banner-mythic-rising",
    name: "Mythic Rising",
    tagline: "Animated profile banner.",
    category: "Banner",
    rarity: "Epic",
    game: "All games",
    emoji: "🎴",
    priceGold: 1500,
    priceGems: null,
  },
  {
    id: "bundle-founder",
    name: "Founder's Bundle",
    tagline: "Skin · Banner · Emote · 1000 Gold.",
    category: "Bundle",
    rarity: "Legendary",
    game: "All games",
    emoji: "💎",
    priceGold: null,
    priceGems: 1800,
    hot: true,
  },
];

export const RARITY_BORDER: Record<StoreItem["rarity"], string> = {
  Common: "from-white/30 to-white/10",
  Rare: "from-cyan to-violet",
  Epic: "from-violet to-magenta",
  Legendary: "from-gold to-magenta",
  Mythic: "from-magenta via-violet to-cyan",
};

export const RARITY_TEXT: Record<StoreItem["rarity"], string> = {
  Common: "text-white/70",
  Rare: "text-cyan",
  Epic: "text-violet",
  Legendary: "text-gold",
  Mythic: "text-magenta",
};

export function getItem(id: string): StoreItem | undefined {
  return STORE_ITEMS.find((i) => i.id === id);
}
