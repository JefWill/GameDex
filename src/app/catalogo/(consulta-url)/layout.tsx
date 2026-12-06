import { type ReactNode, Suspense } from "react";
import { CatalogSearchForm } from "../../../features/catalog/catalog-search-form";

export default function ConsultaUrlLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <h1>Catálogo</h1>
      <Suspense>
        <CatalogSearchForm />
      </Suspense>
      {children}
    </>
  );
}
