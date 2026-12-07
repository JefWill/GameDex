import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cache } from "react";
import { getSupabaseConfig } from "../../lib/supabase/config";
import type { CatalogSearchResult, GameSummary } from "./model";
import { isGameType } from "./game-types";

const SAMPLE_GAME_IDS = ["celeste", "hades"];
const CATALOG_TIMEOUT_MS = 4_000;

type CatalogFilterInput = { titulo?: unknown; ano?: unknown; tipo?: unknown };
type GameDetails = GameSummary & { summary: string };

export function isGameTypeFilterEnabled() {
  return process.env.GAMEDEX_GAME_TYPES === "1";
}

export function readCatalogFilters(source: { getAll(name: string): unknown[] }): CatalogFilterInput {
  function read(name: string) {
    const values = source.getAll(name);
    return values.length > 1 ? values : values[0];
  }

  return { titulo: read("titulo"), ano: read("ano"), tipo: read("tipo") };
}

export function normalizeCatalogFilters(input: CatalogFilterInput, { titleRequired = false } = {}) {
  if ((input.titulo != null && typeof input.titulo !== "string") ||
      (input.ano != null && typeof input.ano !== "string") ||
      (input.tipo != null && typeof input.tipo !== "string")) {
    return { valid: false, message: "Informe apenas um título e um ano de cada vez, e escolha apenas um tipo." } as const;
  }

  const title = input.titulo?.trim() ?? "";
  const year = input.ano?.trim() ?? "";
  const gameType = input.tipo?.trim() ?? "";

  if (title.length > 100 || title.includes("\0")) {
    return { valid: false, message: "Use um título válido de até 100 caracteres." } as const;
  }
  if (year && (!/^\d{4}$/.test(year) || year === "0000")) {
    return { valid: false, message: "Informe um ano válido com quatro algarismos." } as const;
  }
  if (titleRequired && !title) {
    return { valid: false, message: "Informe um título para pesquisar." } as const;
  }
  if (year && !title) {
    return { valid: false, message: "Informe um título para filtrar por ano." } as const;
  }

  if (gameType && (!isGameTypeFilterEnabled() || !isGameType(gameType))) {
    return { valid: false, message: "Escolha um tipo de jogo disponível." } as const;
  }

  return { valid: true, title, year: year ? Number(year) : null, gameType } as const;
}

function createPublicCatalogClient(request: typeof fetch) {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error("Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY para consultar o catálogo.");
  }

  return createClient(config.url, config.publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    db: { timeout: CATALOG_TIMEOUT_MS, retry: false },
    global: { fetch: request },
  });
}

export async function searchGames(input: CatalogFilterInput, options?: { titleRequired?: boolean }): Promise<CatalogSearchResult> {
  const filters = normalizeCatalogFilters(input, options);
  if (!filters.valid) return { status: "invalid", message: filters.message };

  try {
    const client = createPublicCatalogClient((input, init) => fetch(input, { ...init, cache: "no-store" }));
    const fields = isGameTypeFilterEnabled()
      ? "id,title,release_year,image_path,game_type"
      : "id,title,release_year,image_path";
    let query = client.from("games").select(fields);

    if (filters.title) {
      // O operador imatch faz a busca parcial sem transformar a entrada em curingas.
      const literalTitle = filters.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      query = query.filter("title", "imatch", literalTitle);
    }
    if (filters.year !== null) query = query.eq("release_year", filters.year);
    if (filters.gameType) query = query.eq("game_type", filters.gameType);

    const { data, error } = await query.order("title").order("id").limit(50).overrideTypes<GameSummary[]>();
    if (error) return { status: "unavailable" };

    return { status: "ok", games: data };
  } catch {
    return { status: "unavailable" };
  }
}

export const getGame = cache(async (id: string) => {
  const client = createPublicCatalogClient((input, init) => fetch(input, { ...init, next: { revalidate: 300 } }));
  const { data, error } = await client.from("games")
    .select("id,title,release_year,summary,image_path")
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<GameDetails>();

  if (error) throw new Error("Não foi possível consultar os detalhes do jogo.");
  return data;
});

export async function getSampleGameParams() {
  return Promise.all(SAMPLE_GAME_IDS.map(async (id) => {
    if (!await getGame(id)) {
      throw new Error(`O jogo ${id} não está no catálogo. Aplique a migration de dados antes do build.`);
    }
    return { id };
  }));
}
