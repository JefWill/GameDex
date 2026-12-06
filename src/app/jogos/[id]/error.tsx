"use client";

import Link from "next/link";

export default function GameDetailsError() {
  return (
    <section className="panel">
      <h1>Detalhes indisponíveis</h1>
      <p>Não foi possível consultar o jogo. Tente novamente mais tarde.</p>
      <Link href="/catalogo">Voltar ao catálogo</Link>
    </section>
  );
}
