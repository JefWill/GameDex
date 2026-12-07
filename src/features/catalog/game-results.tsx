import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AvisoDeBusca } from "./aviso-de-busca";
import type { GameSummary } from "./model";

export function GameResults({ games, renderAction, heading: Heading = "h2" }: {
  games: GameSummary[];
  renderAction?: (gameId: string) => ReactNode;
  heading?: "h2" | "h3";
}) {
  if (games.length === 0) {
    return <AvisoDeBusca titulo="Nenhum jogo encontrado." mensagem="Altere o título ou o ano e pesquise novamente." role="status" />;
  }

  return (
    <section className="catalog-results" aria-label="Jogos">
      <Heading>Jogos</Heading>
      <ul>
        {games.map((game) => (
          <li key={game.id}>
            <div className="catalog-result-game">
              <GameResultTitle game={game} />
              <span>{game.release_year}</span>
            </div>
            {renderAction?.(game.id)}
          </li>
        ))}
      </ul>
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
