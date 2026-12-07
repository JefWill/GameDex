import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SessionMenu } from "../features/auth/session-menu";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GameDex", template: "%s | GameDex" },
  description: "Catálogo de jogos e backlog pessoal.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="container header-content">
            <Link className="brand" href="/">GameDex</Link>
            <nav aria-label="Navegação principal">
              <Link href="/">Início</Link>
              <Link href="/catalogo">Catálogo</Link>
              <Link href="/backlog">Backlog</Link>
              <SessionMenu />
            </nav>
          </div>
        </header>
        <main className="container page">{children}</main>
      </body>
    </html>
  );
}
