import type { Metadata } from "next";
import { AvisoDeBusca } from "../../../features/catalog/aviso-de-busca";

export const metadata: Metadata = { title: "Busca rápida" };

export default function BuscaRapidaPage() {
  return (
    <>
      <h1>Busca rápida</h1>
      <AvisoDeBusca mensagem="A busca interativa será disponibilizada após a integração com a API do GameDex." />
    </>
  );
}
