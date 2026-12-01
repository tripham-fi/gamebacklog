import { eq } from "drizzle-orm";
import { db } from "./client";
import { games, NewGame } from "./schema";
import { BacklogStatus } from "../constants/types";

export async function addGame(game: NewGame): Promise<boolean> {
  const result = await db
    .insert(games)
    .values(game)
    .onConflictDoNothing({ target: games.gameID })
    .returning({ id: games.id });
  return result.length > 0;
}

export async function removeGame(gameID: string) {
  await db.delete(games).where(eq(games.gameID, gameID));
}

export async function updateStatus(gameID: string, status: BacklogStatus) {
  await db
    .update(games)
    .set({
      status,
      completedAt: status === "completed" ? new Date().toISOString() : null,
    })
    .where(eq(games.gameID, gameID));
}

export async function updateTargetPrice(gameID: string, price: number | null) {
  await db.update(games).set({ targetPrice: price }).where(eq(games.gameID, gameID));
}

export async function updateLastPrice(gameID: string, price: number) {
  await db.update(games).set({ lastPrice: price }).where(eq(games.gameID, gameID));
}