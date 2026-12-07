import { type ReactNode, Suspense } from "react";
import { CatalogSearchForm } from "../../../features/catalog/catalog-search-form";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";
import { QuickSearchDisclosure } from "../../../features/catalog/quick-search-disclosure";
import BuscaRapidaPage from "../busca-rapida/page";

export default function ConsultaUrlLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <h1>Catálogo</h1>
      <AvisoDeBusca titulo="Busca pelo catálogo." mensagem="O título e o ano ficam na URL para você compartilhar a pesquisa." />
      <Suspense>
        <CatalogSearchForm />
      </Suspense>
      {children}
      <QuickSearchDisclosure><BuscaRapidaPage /></QuickSearchDisclosure>
    </>
  );
}
