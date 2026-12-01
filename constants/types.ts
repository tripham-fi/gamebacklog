import { NavigationProp } from "@react-navigation/native";

export const BACKLOG_STATUSES = [
  "not_own",
  "own",
  "playing",
  "completed",
] as const;
export type BacklogStatus = (typeof BACKLOG_STATUSES)[number];

export const STATUS_LABELS: Record<BacklogStatus, string> = {
  not_own: "Not Own",
  own: "Own",
  playing: "Playing",
  completed: "Completed",
};

export type RootStackParamList = {
  BacklogOverview: undefined;
  SearchGame: undefined;
  GameDetail: {
    gameID: string;
  };
};

export type StackNavigation = NavigationProp<RootStackParamList>;

export type RootBottomTabsParamList = {
  GameBrowse: undefined;
  MyGame: undefined;
  MyWishList: undefined;
  AppSetting: undefined;
};

export type Option = { code: string; label: string };

export type Game = {
  gameID: string;
  dealID: string;
  title: string;
  salePrice: string;
  normalPrice: string;
  isOnSale: string;
  steamRatingText: string;
  steamRatingPercent: string;
  steamRatingCount: string;
  releaseDate: number;
  lastChange: number;
  thumb: string;
};

export type GameCardData = {
  dealID: string;
  gameID: string;
  title: string;
  thumb: string;
  price: number;
  normalPrice?: number;
};

export type GameSearchResult = {
  gameID: string;
  steamAppID: string | null;
  cheapest: string;
  cheapestDealID: string;
  external: string;
  thumb: string;
};

export type currencyRate = {
  date: Date;
  base: string;
  quote: string;
  rate: number;
};

export type dealInfo = {
  storeID: string;
  dealID: string;
  price: number;
  retailPrice: number;
  savings: number;
};

export type GameDetail = {
  info: {
    title: string;
    steamAppID: string;
    thumb: string;
  };
  cheapestPriceEver: {
    price: number;
    date: number;
  };
  deals: dealInfo[];
};

export type ErrorResult = {
  status: number;
  message: string;
};

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}
