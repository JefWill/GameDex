"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteHeader({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const inCatalog = pathname === "/catalogo" || pathname?.startsWith("/catalogo/") || pathname?.startsWith("/jogos/");

  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="brand" href="/">GameDex</Link>
        <nav aria-label="Navegação principal">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Início</Link>
          <Link href="/catalogo" aria-current={inCatalog ? "page" : undefined}>Catálogo</Link>
          <Link href="/backlog" aria-current={pathname === "/backlog" ? "page" : undefined}>Backlog</Link>
          {children}
        </nav>
      </div>
    </header>
  );
}
