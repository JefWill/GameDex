import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SessionMenu } from "../features/auth/session-menu";
import { SiteHeader } from "../features/navigation/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GameDex", template: "%s | GameDex" },
  description: "Catálogo de jogos e backlog pessoal.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <SiteHeader><SessionMenu /></SiteHeader>
        <main className="container page">{children}</main>
        <footer className="container site-footer">
          Capas: direitos dos respectivos desenvolvedores e editoras.
        </footer>
      </body>
    </html>
  );
}
