import Link from "next/link";
import type { ReactNode } from "react";

export default function CatalogoLayout({ children }: { children: ReactNode }) {
  return (
    <section className="panel" aria-label="Catálogo">
      <nav className="section-nav" aria-label="Modos de busca do catálogo">
        <Link href="/catalogo">Busca pelo catálogo</Link>
        <Link href="/catalogo/busca-rapida">Busca rápida</Link>
      </nav>
      {children}
    </section>
  );
}
