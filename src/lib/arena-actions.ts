"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "./session";
import { addAchievement, addGems, addGold, addXp, getUserById, updateUser } from "./users";
import { getItem } from "./store-items";

export type ActionResult = { ok: true; message: string } | { ok: false; error: string };

export async function buyItemAction(itemId: string, currency: "gold" | "gems"): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "You must be logged in." };
  const user = getUserById(session.userId);
  if (!user) return { ok: false, error: "User not found." };
  const item = getItem(itemId);
  if (!item) return { ok: false, error: "Item not found." };
  const price = currency === "gold" ? item.priceGold : item.priceGems;
  if (price === null || price === undefined) {
    return { ok: false, error: `This item is not available for ${currency}.` };
  }
  const balance = currency === "gold" ? user.gold : user.gems;
  if (balance < price) {
    return { ok: false, error: `Not enough ${currency}. You need ${price - balance} more.` };
  }
  if (currency === "gold") addGold(user.id, -price);
  else addGems(user.id, -price);

  // First purchase achievement
  if (!user.achievements.includes("social")) {
    addAchievement(user.id, "social");
  }
  revalidatePath("/arena", "layout");
  return { ok: true, message: `${item.name} unlocked! Equip it from your inventory.` };
}

export async function claimQuestAction(questId: string, xpReward: number, goldReward: number): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "You must be logged in." };
  const user = getUserById(session.userId);
  if (!user) return { ok: false, error: "User not found." };
  addXp(user.id, xpReward);
  addGold(user.id, goldReward);
  if (!user.achievements.includes("first-blood")) {
    addAchievement(user.id, "first-blood");
  }
  revalidatePath("/arena", "layout");
  return { ok: true, message: `Quest ${questId} complete! +${xpReward} XP · +${goldReward} gold.` };
}

export async function registerTournamentAction(tournamentId: string): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "You must be logged in." };
  revalidatePath("/arena/tournaments");
  return { ok: true, message: `Registered for ${tournamentId}. May the gods of latency be with you.` };
}

export async function updateProfileAction(formData: FormData): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "You must be logged in." };
  const bio = String(formData.get("bio") ?? "").slice(0, 200).trim();
  const title = String(formData.get("title") ?? "").slice(0, 32).trim();
  updateUser(session.userId, { bio, title });
  revalidatePath("/arena/profile");
  return { ok: true, message: "Profile updated." };
}

export async function playMatchAction(): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "You must be logged in." };
  const user = getUserById(session.userId);
  if (!user) return { ok: false, error: "User not found." };
  // Simulate a match result
  const win = Math.random() > 0.35;
  const xp = win ? 350 + Math.floor(Math.random() * 250) : 80 + Math.floor(Math.random() * 80);
  const gold = win ? 120 + Math.floor(Math.random() * 80) : 30 + Math.floor(Math.random() * 30);
  addXp(user.id, xp);
  addGold(user.id, gold);
  updateUser(user.id, { wins: user.wins + (win ? 1 : 0), losses: user.losses + (win ? 0 : 1) });
  if (win && !user.achievements.includes("first-blood")) {
    addAchievement(user.id, "first-blood");
  }
  if (user.wins + (win ? 1 : 0) >= 100 && !user.achievements.includes("100-wins")) {
    addAchievement(user.id, "100-wins");
  }
  revalidatePath("/arena", "layout");
  return { ok: true, message: win ? `Victory! +${xp} XP · +${gold} gold` : `Defeat. +${xp} XP · +${gold} gold` };
}
