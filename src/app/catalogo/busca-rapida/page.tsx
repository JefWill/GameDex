import type { Metadata } from "next";
import { QuickSearch } from "../../../features/catalog/quick-search";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";

export const metadata: Metadata = { title: "Busca rápida" };

export default function BuscaRapidaPage() {
  return (
    <>
      <h1>Busca rápida</h1>
      <AvisoDeBusca titulo="Busca rápida." mensagem="Pesquise jogos sem mudar o endereço da página." />
      <QuickSearch />
    </>
  );
}
