import type { Metadata } from "next";
import { AvisoDeBusca } from "../../features/catalog/aviso-de-busca";

export const metadata: Metadata = { title: "Catálogo" };

export default function CatalogoPage() {
  return (
    <>
      <h1>Catálogo</h1>
      <AvisoDeBusca mensagem="A busca por título e ano será disponibilizada quando o catálogo for integrado." />
    </>
  );
}
