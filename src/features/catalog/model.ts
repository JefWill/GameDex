import type { GameType } from "./game-types";

export type GameSummary = {
  id: string;
  title: string;
  release_year: number;
  image_path: string | null;
  game_type?: GameType | null;
};

export type CatalogSearchResult =
  | { status: "ok"; games: GameSummary[] }
  | { status: "invalid"; message: string }
  | { status: "unavailable"; message?: string };

export type CatalogApiResponse = { jogos: GameSummary[] } | { erro: string };

export const catalogUnavailableMessage = "Não foi possível consultar os jogos. Tente novamente mais tarde.";
