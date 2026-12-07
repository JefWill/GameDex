import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BacklogEntryControls, BacklogMutationFeedback } from "../../features/backlog/forms";
import { type BacklogStatus, isBacklogStatus, statusLabels } from "../../features/backlog/model";
import { BacklogSearchForm } from "../../features/backlog/search-form";
import { getAuthenticatedSupabase } from "../../lib/supabase/server";
import { authUnavailableMessage } from "../../lib/supabase/config";

export const metadata: Metadata = { title: "Backlog" };
export const dynamic = "force-dynamic";

type BacklogEntry = {
  id: string;
  game_id: string;
  status: BacklogStatus;
  game: { title: string; release_year: number; image_path: string | null } | null;
};

export default async function BacklogPage({ searchParams }: {
  searchParams: Promise<{ erro?: string | string[]; status?: string | string[] }>;
}) {
  const session = await getAuthenticatedSupabase();
  if (session.status === "anonymous") redirect("/login");
  if (session.status === "unavailable") {
    return <section className="panel"><h1>Backlog</h1><p role="alert">{authUnavailableMessage}</p></section>;
  }
  const { erro, status: requestedStatus } = await searchParams;
  const status = isBacklogStatus(requestedStatus) ? requestedStatus : null;
  const { data: entries, error } = await session.supabase.from("backlog_entries")
    .select("id,game_id,status,game:games(title,release_year,image_path)")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false }).order("id")
    .overrideTypes<BacklogEntry[], { merge: false }>();
  const counts: Record<BacklogStatus, number> = { want_to_play: 0, playing: 0, completed: 0 };
  for (const entry of entries ?? []) counts[entry.status]++;
  const visibleEntries = entries?.filter((entry) => !status || entry.status === status) ?? [];

  return (
    <section>
      <h1>Backlog</h1>
      {erro === "saida" && <p className="notice" role="alert">Não foi possível encerrar a sessão. Tente novamente.</p>}
      <nav className="backlog-filters" aria-label="Filtrar backlog por status">
        <Link href="/backlog" aria-current={!status ? "page" : undefined}>Todos{!error && <span>{entries.length}</span>}</Link>
        {Object.entries(statusLabels).map(([value, label]) => (
          <Link key={value} href={`/backlog?status=${value}`} aria-current={status === value ? "page" : undefined}>
            {label}{!error && isBacklogStatus(value) && <span>{counts[value]}</span>}
          </Link>
        ))}
      </nav>
      <BacklogMutationFeedback>
        {error ? (
          <p className="notice" role="alert">Não foi possível carregar o backlog. Recarregue a página para tentar novamente.</p>
        ) : visibleEntries.length === 0 ? (
          <p>{status ? "Nenhum jogo neste status." : "Seu backlog está vazio."}{" "}
            <Link href={status ? "/backlog" : "/catalogo"}>{status ? "Ver todos os jogos do backlog" : "Escolher um jogo no catálogo"}</Link>
          </p>
        ) : (
          <ul className="backlog-list" aria-label="Jogos do backlog">
            {visibleEntries.map((entry) => (
              <li key={entry.id}>
                <Link className="backlog-game" href={`/jogos/${encodeURIComponent(entry.game_id)}`}>
                  <Image
                    className="backlog-cover"
                    src={entry.game?.image_path || "/images/game-cover.png"}
                    alt=""
                    width={64}
                    height={96}
                  />
                  <div>
                    <h2>{entry.game?.title ?? entry.game_id}</h2>
                    <div className="backlog-meta">
                      {entry.game && <span>{entry.game.release_year}</span>}
                      <span className="status-badge" data-status={entry.status}>{statusLabels[entry.status]}</span>
                    </div>
                  </div>
                </Link>
                <BacklogEntryControls id={entry.id} status={entry.status} />
              </li>
            ))}
          </ul>
        )}
        <BacklogSearchForm />
      </BacklogMutationFeedback>
    </section>
  );
}
