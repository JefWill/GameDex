import type { Metadata } from "next";
import { QuickSearch } from "../../../features/catalog/quick-search";

export const metadata: Metadata = { title: "Busca rápida" };

export default function BuscaRapidaPage() {
  return (
    <>
      <h1>Busca rápida</h1>
      <QuickSearch />
    </>
  );
}
