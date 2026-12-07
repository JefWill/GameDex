import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AvisoDeBusca } from "./aviso-de-busca";
import type { GameSummary } from "./model";

export function GameResults({ games, renderAction, asTable = false, heading: Heading = "h2" }: {
  games: GameSummary[];
  renderAction?: (gameId: string) => ReactNode;
  heading?: "h2" | "h3";
  asTable?: boolean;
}) {
  if (games.length === 0) {
    return <AvisoDeBusca titulo="Nenhum jogo encontrado." mensagem="Altere o título ou o ano e pesquise novamente." role="status" />;
  }

  return (
    <section className="catalog-results" aria-label="Jogos">
      <Heading>Jogos</Heading>
      {asTable ? (
        <table className="catalog-table" aria-label="Resultados da busca rápida">
          <thead><tr><th scope="col">Título</th><th scope="col">Ano</th></tr></thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id}><td><GameResultTitle game={game} /></td><td>{game.release_year}</td></tr>
            ))}
          </tbody>
        </table>
      ) : <ul>
        {games.map((game) => (
          <li key={game.id}>
            <div className="catalog-result-game">
              <GameResultTitle game={game} />
              <span>{game.release_year}</span>
            </div>
            {renderAction?.(game.id)}
          </li>
        ))}
      </ul>}
    </section>
  );
}

function GameResultTitle({ game }: { game: GameSummary }) {
  return (
    <div className="catalog-result-title">
      <Image src={game.image_path || "/images/game-cover.png"} alt="" width={36} height={45} />
      <Link href={`/jogos/${encodeURIComponent(game.id)}`}>{game.title}</Link>
    </div>
  );
}
