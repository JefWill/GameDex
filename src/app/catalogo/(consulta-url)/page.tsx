import type { Metadata } from "next";
import Link from "next/link";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";
import { searchGames } from "../../../features/catalog/catalog";

export const metadata: Metadata = { title: "Catálogo" };

export default async function CatalogoPage({ searchParams }: {
  searchParams: Promise<{ titulo?: string | string[]; ano?: string | string[] }>;
}) {
  const result = await searchGames(await searchParams);

  if (result.status === "invalid") {
    return <AvisoDeBusca titulo="Filtros inválidos." mensagem={result.message} />;
  }
  if (result.status === "unavailable") {
    return <AvisoDeBusca titulo="Catálogo indisponível." mensagem="Não foi possível consultar os jogos. Tente novamente mais tarde." />;
  }
  if (result.games.length === 0) {
    return <AvisoDeBusca titulo="Nenhum jogo encontrado." mensagem="Altere o título ou o ano e pesquise novamente." />;
  }

  return (
    <section className="catalog-results" aria-labelledby="catalog-results-heading">
      <h2 id="catalog-results-heading">Jogos</h2>
      <ul>
        {result.games.map((game) => (
          <li key={game.id}>
            <Link href={`/jogos/${encodeURIComponent(game.id)}`}>{game.title}</Link>
            <span>{game.release_year}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
