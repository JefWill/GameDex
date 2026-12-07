"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import { gameTypeLabels } from "./game-types";

export function CatalogSearchForm({ showGameType }: { showGameType: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTitle = searchParams?.get("titulo") ?? "";
  const currentYear = searchParams?.get("ano") ?? "";
  const currentType = searchParams?.get("tipo") ?? "";
  const [title, setTitle] = useState(currentTitle);
  const [year, setYear] = useState(currentYear);
  const [gameType, setGameType] = useState(currentType);

  useEffect(() => {
    setTitle(currentTitle);
    setYear(currentYear);
    setGameType(currentType);
  }, [currentTitle, currentYear, currentType, searchParams]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new URLSearchParams({ titulo: title.trim() });
    if (year.trim()) query.set("ano", year.trim());
    if (showGameType && gameType) query.set("tipo", gameType);
    router.push(`/catalogo?${query.toString()}`);
  }

  return (
    <form method="get" action="/catalogo" onSubmit={submit} className="catalog-form">
      <label>
        Título
        <input name="titulo" type="search" required={!gameType} maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label>
        Ano (opcional)
        <input name="ano" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} value={year} onChange={(event) => setYear(event.target.value)} />
      </label>
      {showGameType && <label className="catalog-type">
        Tipo (opcional)
        <select name="tipo" value={gameType} onChange={(event) => setGameType(event.target.value)}>
          <option value="">Todos</option>
          {Object.entries(gameTypeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>}
      <button className="primary-link">Pesquisar</button>
      {(currentTitle || currentYear || currentType) && <Link href="/catalogo">Limpar filtros</Link>}
    </form>
  );
}
