import { type ReactNode, Suspense } from "react";
import { CatalogSearchForm } from "../../../features/catalog/catalog-search-form";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";
import { QuickSearchDisclosure } from "../../../features/catalog/quick-search-disclosure";
import BuscaRapidaPage from "../busca-rapida/page";
import { isGameTypeFilterEnabled } from "../../../features/catalog/catalog";

export default function ConsultaUrlLayout({ children }: { children: ReactNode }) {
  const showGameType = isGameTypeFilterEnabled();

  return (
    <>
      <h1>Catálogo</h1>
      <AvisoDeBusca
        titulo="Busca pelo catálogo."
        mensagem={showGameType ? "Encontre seu próximo jogo pelo título, ano ou tipo." : "Encontre seu próximo jogo pelo título ou ano."}
      />
      <Suspense>
        <CatalogSearchForm showGameType={showGameType} />
      </Suspense>
      {children}
      <QuickSearchDisclosure><BuscaRapidaPage /></QuickSearchDisclosure>
    </>
  );
}
