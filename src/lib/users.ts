import "server-only";
import bcrypt from "bcryptjs";

export type UserRecord = {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  level: number;
  xp: number;
  rank: string;
  wins: number;
  losses: number;
  gold: number;
  gems: number;
  achievements: string[];
  friends: string[];
  bio: string;
  title: string;
  createdAt: number;
};

type Store = {
  byId: Map<string, UserRecord>;
  byEmail: Map<string, string>;
  byUsername: Map<string, string>;
};

const globalForStore = globalThis as unknown as { __laUserStore?: Store };

function getStore(): Store {
  if (!globalForStore.__laUserStore) {
    globalForStore.__laUserStore = {
      byId: new Map(),
      byEmail: new Map(),
      byUsername: new Map(),
    };
    seedDemoUsers(globalForStore.__laUserStore);
  }
  return globalForStore.__laUserStore;
}

function seedDemoUsers(store: Store) {
  const demo: Array<Omit<UserRecord, "id" | "createdAt" | "passwordHash"> & { password: string }> = [
    { username: "ShadowReaper", email: "shadow@arena.gg", password: "Legend!23", level: 87, xp: 142850, rank: "Mythic", wins: 1284, losses: 312, gold: 28400, gems: 1240, achievements: ["first-blood","unstoppable","tournament-champion","mythic-tier","100-wins","sharpshooter"], friends: [], bio: "I came, I queued, I conquered.", title: "Eternal Champion" },
    { username: "PixelWolf", email: "wolf@arena.gg", password: "Legend!23", level: 72, xp: 98430, rank: "Diamond", wins: 940, losses: 401, gold: 14200, gems: 620, achievements: ["first-blood","100-wins","sharpshooter"], friends: [], bio: "Lone wolf. Pack hunter.", title: "Void Stalker" },
    { username: "NeonSamurai", email: "samurai@arena.gg", password: "Legend!23", level: 64, xp: 76210, rank: "Diamond", wins: 712, losses: 290, gold: 9800, gems: 410, achievements: ["first-blood","sharpshooter"], friends: [], bio: "Honor in every cut.", title: "Blade of Neon" },
    { username: "RoguePhantom", email: "rogue@arena.gg", password: "Legend!23", level: 58, xp: 64200, rank: "Platinum", wins: 540, losses: 280, gold: 7100, gems: 220, achievements: ["first-blood"], friends: [], bio: "", title: "Shadow Walker" },
    { username: "IronValkyrie", email: "iron@arena.gg", password: "Legend!23", level: 53, xp: 52800, rank: "Platinum", wins: 471, losses: 252, gold: 5600, gems: 180, achievements: ["first-blood"], friends: [], bio: "", title: "Sky Reaver" },
    { username: "GlitchWitch", email: "glitch@arena.gg", password: "Legend!23", level: 49, xp: 44120, rank: "Gold", wins: 380, losses: 240, gold: 4100, gems: 90, achievements: ["first-blood"], friends: [], bio: "", title: "Spellslinger" },
  ];
  for (const u of demo) {
    const id = crypto.randomUUID();
    const passwordHash = bcrypt.hashSync(u.password, 10);
    const record: UserRecord = {
      id,
      username: u.username,
      email: u.email,
      passwordHash,
      level: u.level,
      xp: u.xp,
      rank: u.rank,
      wins: u.wins,
      losses: u.losses,
      gold: u.gold,
      gems: u.gems,
      achievements: u.achievements,
      friends: u.friends,
      bio: u.bio,
      title: u.title,
      createdAt: Date.now(),
    };
    store.byId.set(id, record);
    store.byEmail.set(u.email.toLowerCase(), id);
    store.byUsername.set(u.username.toLowerCase(), id);
  }
  // Make demo users all friends with each other
  const ids = Array.from(store.byId.keys());
  for (const id of ids) {
    const u = store.byId.get(id)!;
    u.friends = ids.filter((x) => x !== id).slice(0, 4);
  }
}

export async function createUser(input: {
  username: string;
  email: string;
  password: string;
}): Promise<{ ok: true; user: UserRecord } | { ok: false; error: string }> {
  const store = getStore();
  const emailKey = input.email.toLowerCase();
  const usernameKey = input.username.toLowerCase();
  if (store.byEmail.has(emailKey)) {
    return { ok: false, error: "Email already registered" };
  }
  if (store.byUsername.has(usernameKey)) {
    return { ok: false, error: "Username already taken" };
  }
  const id = crypto.randomUUID();
  const passwordHash = await bcrypt.hash(input.password, 10);
  const record: UserRecord = {
    id,
    username: input.username,
    email: input.email,
    passwordHash,
    level: 1,
    xp: 0,
    rank: "Bronze",
    wins: 0,
    losses: 0,
    gold: 500,
    gems: 50,
    achievements: [],
    friends: [],
    bio: "",
    title: "Rookie",
    createdAt: Date.now(),
  };
  store.byId.set(id, record);
  store.byEmail.set(emailKey, id);
  store.byUsername.set(usernameKey, id);
  // Welcome friend: make them friends with the top demo user
  const top = Array.from(store.byId.values())
    .filter((u) => u.id !== id)
    .sort((a, b) => b.xp - a.xp)[0];
  if (top) {
    record.friends.push(top.id);
    top.friends.push(id);
  }
  return { ok: true, user: record };
}

export function updateUser(id: string, patch: Partial<Omit<UserRecord, "id" | "passwordHash" | "createdAt">>): UserRecord | null {
  const store = getStore();
  const user = store.byId.get(id);
  if (!user) return null;
  Object.assign(user, patch);
  return user;
}

export function addAchievement(id: string, achievementId: string): UserRecord | null {
  const store = getStore();
  const user = store.byId.get(id);
  if (!user) return null;
  if (!user.achievements.includes(achievementId)) {
    user.achievements = [...user.achievements, achievementId];
  }
  return user;
}

export function addGold(id: string, amount: number): UserRecord | null {
  const store = getStore();
  const user = store.byId.get(id);
  if (!user) return null;
  user.gold += amount;
  if (user.gold < 0) user.gold = 0;
  return user;
}

export function addGems(id: string, amount: number): UserRecord | null {
  const store = getStore();
  const user = store.byId.get(id);
  if (!user) return null;
  user.gems += amount;
  if (user.gems < 0) user.gems = 0;
  return user;
}

export function addXp(id: string, amount: number): UserRecord | null {
  const store = getStore();
  const user = store.byId.get(id);
  if (!user) return null;
  user.xp += amount;
  user.level = Math.floor(user.xp / 2000) + 1;
  // Recompute rank
  user.rank = computeRank(user.xp);
  return user;
}

function computeRank(xp: number): string {
  if (xp >= 120000) return "Mythic";
  if (xp >= 80000) return "Diamond";
  if (xp >= 50000) return "Platinum";
  if (xp >= 25000) return "Gold";
  if (xp >= 8000) return "Silver";
  return "Bronze";
}

export async function verifyUser(emailOrUsername: string, password: string): Promise<UserRecord | null> {
  const store = getStore();
  const key = emailOrUsername.toLowerCase();
  const id = store.byEmail.get(key) ?? store.byUsername.get(key);
  if (!id) return null;
  const user = store.byId.get(id);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}

export function getUserById(id: string): UserRecord | null {
  return getStore().byId.get(id) ?? null;
}

export function getAllUsers(): UserRecord[] {
  return Array.from(getStore().byId.values());
}

export function getLeaderboard(limit = 10): UserRecord[] {
  return getAllUsers()
    .sort((a, b) => b.xp - a.xp)
    .slice(0, limit);
}
