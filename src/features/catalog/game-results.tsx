import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AvisoDeBusca } from "./aviso-de-busca";
import { gameTypeLabels } from "./game-types";
import type { GameSummary } from "./model";

export function GameResults({ games, renderAction, layout = "list", heading: Heading = "h2" }: {
  games: GameSummary[];
  renderAction?: (gameId: string) => ReactNode;
  heading?: "h2" | "h3";
  layout?: "list" | "table" | "grid";
}) {
  if (games.length === 0) {
    return <AvisoDeBusca titulo="Nenhum jogo encontrado." mensagem="Altere o título ou o ano e pesquise novamente." role="status" />;
  }

  return (
    <section className="catalog-results" aria-label="Jogos">
      <Heading>Jogos</Heading>
      {layout === "grid" ? (
        <ul className="catalog-grid">
          {games.map((game) => (
            <li key={game.id}>
              <Link className="catalog-card" href={`/jogos/${encodeURIComponent(game.id)}`}>
                <Image
                  className="catalog-card-cover"
                  src={game.image_path || "/images/game-cover.png"}
                  alt=""
                  width={240}
                  height={360}
                  sizes="(max-width: 699px) 45vw, (max-width: 1150px) 22vw, 254px"
                />
                <span className="catalog-card-info">
                  <strong>{game.title}</strong>
                  <span>{game.release_year}{game.game_type && ` · ${gameTypeLabels[game.game_type]}`}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : layout === "table" ? (
        <table className="catalog-table" aria-label="Resultados da busca rápida">
          <thead><tr><th scope="col">Título</th><th scope="col">Ano</th></tr></thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id}><td><GameResultTitle game={game} /></td><td>{game.release_year}</td></tr>
            ))}
          </tbody>
        </table>
      ) : <ul className="catalog-list">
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
      <Image src={game.image_path || "/images/game-cover.png"} alt="" width={36} height={54} />
      <Link href={`/jogos/${encodeURIComponent(game.id)}`}>{game.title}</Link>
    </div>
  );
}
