import type { Metadata } from "next";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";
import { searchGames } from "../../../features/catalog/catalog";
import { GameResults } from "../../../features/catalog/game-results";
import { catalogUnavailableMessage } from "../../../features/catalog/model";

export const metadata: Metadata = { title: "Catálogo" };

export default async function CatalogoPage({ searchParams }: {
  searchParams: Promise<{ titulo?: string | string[]; ano?: string | string[]; tipo?: string | string[] }>;
}) {
  const result = await searchGames(await searchParams);

  if (result.status === "invalid") {
    return <AvisoDeBusca titulo="Filtros inválidos." mensagem={result.message} />;
  }
  if (result.status === "unavailable") {
    return <AvisoDeBusca titulo="Catálogo indisponível." mensagem={catalogUnavailableMessage} />;
  }

  return <GameResults games={result.games} layout="grid" />;
}
