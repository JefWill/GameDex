import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddBacklogForm } from "../../../features/backlog/forms";
import { getGame, getSampleGameParams } from "../../../features/catalog/catalog";
import { isGameId } from "../../../features/catalog/game-id";

export const dynamicParams = true;

export async function generateStaticParams() {
  return getSampleGameParams();
}

type GamePageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { id } = await params;
  const game = isGameId(id) ? await getGame(id) : null;
  return { title: game?.title ?? "Jogo não encontrado" };
}

export default async function GameDetailsPage({ params }: GamePageProps) {
  const { id } = await params;
  if (!isGameId(id)) notFound();
  const game = await getGame(id);
  if (!game) notFound();

  return (
    <article className="panel game-detail">
      <Image
        src={game.image_path || "/images/game-cover.png"}
        alt={game.image_path ? `Capa de ${game.title}` : ""}
        width={320}
        height={game.image_path ? 480 : 400}
      />
      <div>
        <h1>{game.title}</h1>
        <p>Ano de lançamento {game.release_year}</p>
        <p>{game.summary}</p>
        <AddBacklogForm gameId={game.id} />
        <Link href="/catalogo">Voltar ao catálogo</Link>
      </div>
    </article>
  );
}
