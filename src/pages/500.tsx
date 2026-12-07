import Head from "next/head";
import Link from "next/link";
import { SiteHeader } from "../features/navigation/site-header";

export default function ServerErrorPage() {
  return (
    <div lang="pt-BR">
      <Head><title>Serviço indisponível | GameDex</title></Head>
      <SiteHeader />
      <main className="container page">
        <section className="panel">
          <h1>Serviço indisponível</h1>
          <p>Não foi possível carregar esta página. Tente novamente em alguns instantes.</p>
          <Link href="/catalogo">Voltar ao catálogo</Link>
        </section>
      </main>
    </div>
  );
}
