import type { NextRequest } from "next/server";
import { readCatalogFilters, searchGames } from "../../../features/catalog/catalog";
import { type CatalogApiResponse, catalogUnavailableMessage } from "../../../features/catalog/model";

export async function GET(request: NextRequest) {
  const result = await searchGames(readCatalogFilters(request.nextUrl.searchParams));

  if (result.status === "invalid") {
    return Response.json({ erro: result.message } satisfies CatalogApiResponse, { status: 400 });
  }
  if (result.status === "unavailable") {
    return Response.json({ erro: catalogUnavailableMessage } satisfies CatalogApiResponse, { status: 503 });
  }

  return Response.json({ jogos: result.games } satisfies CatalogApiResponse);
}
