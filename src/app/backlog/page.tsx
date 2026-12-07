import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { logout } from "../../features/auth/actions";
import { BacklogEntryControls } from "../../features/backlog/forms";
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
  game: { title: string; release_year: number } | null;
};

export default async function BacklogPage({ searchParams }: {
  searchParams: Promise<{ erro?: string | string[]; aviso?: string | string[]; status?: string | string[] }>;
}) {
  const session = await getAuthenticatedSupabase();
  if (session.status === "anonymous") redirect("/login");
  if (session.status === "unavailable") {
    return <section className="panel"><h1>Backlog</h1><p role="alert">{authUnavailableMessage}</p></section>;
  }
  const { erro, aviso, status: requestedStatus } = await searchParams;
  const status = isBacklogStatus(requestedStatus) ? requestedStatus : null;
  let query = session.supabase.from("backlog_entries")
    .select("id,game_id,status,game:games(title,release_year)")
    .eq("user_id", session.user.id);
  if (status) query = query.eq("status", status);
  const { data: entries, error } = await query
    .order("created_at", { ascending: false }).order("id")
    .overrideTypes<BacklogEntry[], { merge: false }>();

  return (
    <section className="panel">
      <div className="backlog-header">
        <div>
          <h1>Backlog</h1>
          <p>Sessão ativa para {session.user.email}.</p>
        </div>
        <form action={logout}>
          <button className="secondary-button">Sair</button>
        </form>
      </div>
      {erro === "saida" && <p className="notice" role="alert">Não foi possível encerrar a sessão. Tente novamente.</p>}
      {aviso === "removido" && <p className="notice" role="status">Jogo removido do backlog.</p>}
      <nav className="backlog-filters" aria-label="Filtrar backlog por status">
        <Link href="/backlog" aria-current={!status ? "page" : undefined}>Todos</Link>
        {Object.entries(statusLabels).map(([value, label]) => (
          <Link key={value} href={`/backlog?status=${value}`} aria-current={status === value ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      {error ? (
        <p className="notice" role="alert">Não foi possível carregar o backlog. Recarregue a página para tentar novamente.</p>
      ) : entries.length === 0 ? (
        <p>{status ? "Nenhum jogo neste status." : "Seu backlog está vazio."}{" "}
          <Link href={status ? "/backlog" : "/catalogo"}>{status ? "Ver todos os jogos do backlog" : "Escolher um jogo no catálogo"}</Link>
        </p>
      ) : (
        <ul className="backlog-list" aria-label="Jogos do backlog">
          {entries.map((entry) => (
            <li key={entry.id}>
              <h2><Link href={`/jogos/${encodeURIComponent(entry.game_id)}`}>{entry.game?.title ?? entry.game_id}</Link></h2>
              <p className="backlog-meta">
                {entry.game && <span>{entry.game.release_year}</span>}
                <strong>{statusLabels[entry.status]}</strong>
              </p>
              <BacklogEntryControls id={entry.id} status={entry.status} />
            </li>
          ))}
        </ul>
      )}
      <BacklogSearchForm />
    </section>
  );
}
