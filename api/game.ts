import { DealsRequest } from "../constants/requests";
import { Game, GameDetail, GameSearchResult } from "../constants/types";
import { cheapSharkClient } from "./apiClient";

let storeCache: Record<string, string> | null = null;

export async function fetchDeals(request: DealsRequest = {}): Promise<Game[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  let queryString = new URLSearchParams(request).toString();
  return cheapSharkClient.get<Game[]>(`/deals?${queryString}`);
}

export async function searchGameByTitle(title: string): Promise<GameSearchResult[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const queryString = new URLSearchParams({ title, limit: "20" }).toString();
  return cheapSharkClient.get<GameSearchResult[]>(`/games?${queryString}`);
}

export async function getGameById(gameID: string): Promise<GameDetail> {
  const queryString = new URLSearchParams({ id: gameID}).toString();
  return cheapSharkClient.get<GameDetail>(`/games?${queryString}`);
}

export async function getStoreNames(): Promise<Record<string, string>> {
  if (storeCache) return storeCache;
  const list = await cheapSharkClient.get<{ storeID: string; storeName: string }[]>("/stores");
  storeCache = Object.fromEntries(list.map((s) => [s.storeID, s.storeName]));
  return storeCache;
}
