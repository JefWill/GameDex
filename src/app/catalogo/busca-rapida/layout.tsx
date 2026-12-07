import type { ReactNode } from "react";

export default function BuscaRapidaLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <h1>Busca rápida</h1>
      {children}
    </>
  );
}
