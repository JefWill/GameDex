"use client";

import { type FormEvent, useState } from "react";
import { AvisoDeBusca } from "./aviso-de-busca";
import { GameResults } from "./game-results";
import { type CatalogApiResponse, type GameSummary, catalogUnavailableMessage } from "./model";
import { SearchFields } from "./search-fields";

type QuickSearchResult = { status: "ok"; games: GameSummary[] } | { status: "error"; message: string };

export function QuickSearch() {
  const [values, setValues] = useState({ title: "", year: "" });
  const [result, setResult] = useState<QuickSearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setResult(null);
    try {
      const query = new URLSearchParams({ titulo: values.title });
      if (values.year.trim()) query.set("ano", values.year);
      const response = await fetch(`/api/jogos?${query.toString()}`, { cache: "no-store" });
      const payload: CatalogApiResponse = await response.json();

      if (response.ok && "jogos" in payload && Array.isArray(payload.jogos)) {
        setResult({ status: "ok", games: payload.jogos });
      } else {
        const message = "erro" in payload && typeof payload.erro === "string" ? payload.erro : catalogUnavailableMessage;
        setResult({ status: "error", message });
      }
    } catch {
      setResult({ status: "error", message: "Não foi possível completar a busca. Tente novamente." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="catalog-form" onSubmit={submit} aria-busy={loading}>
        <SearchFields values={values} onChange={setValues} disabled={loading} />
        <button className="primary-link" disabled={loading}>{loading ? "Pesquisando…" : "Pesquisar"}</button>
      </form>
      {loading && <p className="notice" role="status">Pesquisando no catálogo…</p>}
      {result?.status === "error" && <AvisoDeBusca titulo="Falha na busca." mensagem={result.message} role="alert" />}
      {result?.status === "ok" && <GameResults games={result.games} layout="table" />}
    </>
  );
}
