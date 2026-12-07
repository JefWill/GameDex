"use client";

import { useActionState, useState } from "react";
import { AvisoDeBusca } from "../catalog/aviso-de-busca";
import { GameResults } from "../catalog/game-results";
import { catalogUnavailableMessage } from "../catalog/model";
import { SearchFields } from "../catalog/search-fields";
import { AddBacklogForm } from "./forms";
import { searchBacklogGames } from "./search-action";

export function BacklogSearchForm() {
  const [values, setValues] = useState({ title: "", year: "" });
  const [result, submit, pending] = useActionState(searchBacklogGames, null);

  return (
    <section className="backlog-search" aria-labelledby="backlog-search-heading">
      <h2 id="backlog-search-heading">Buscar para adicionar</h2>
      <form className="catalog-form" action={submit} aria-busy={pending}>
        <SearchFields values={values} onChange={setValues} disabled={pending} />
        <button className="primary-link" disabled={pending}>{pending ? "Pesquisando…" : "Pesquisar"}</button>
      </form>
      {pending && <p className="notice" role="status">Pesquisando no catálogo…</p>}
      {!pending && result?.status === "invalid" && <AvisoDeBusca titulo="Filtros inválidos." mensagem={result.message} role="alert" />}
      {!pending && result?.status === "unavailable" && <AvisoDeBusca titulo="Busca indisponível." mensagem={result.message ?? catalogUnavailableMessage} role="alert" />}
      {!pending && result?.status === "ok" && (
        <GameResults games={result.games} heading="h3" renderAction={(id) => <AddBacklogForm gameId={id} showBacklogLink={false} />} />
      )}
    </section>
  );
}
