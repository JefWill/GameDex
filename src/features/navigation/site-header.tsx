import Link from "next/link";
import type { ReactNode } from "react";

export function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="brand" href="/">GameDex</Link>
        <nav aria-label="Navegação principal">
          <Link href="/">Início</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/backlog">Backlog</Link>
          {children}
        </nav>
      </div>
    </header>
  );
}
