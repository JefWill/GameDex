import Head from "next/head";
import Link from "next/link";

export default function ServerErrorPage() {
  return (
    <main lang="pt-BR">
      <Head><title>Serviço indisponível | GameDex</title></Head>
      <h1>Serviço indisponível</h1>
      <p>Não foi possível carregar esta página. Tente novamente em alguns instantes.</p>
      <Link href="/catalogo">Voltar ao catálogo</Link>
    </main>
  );
}
