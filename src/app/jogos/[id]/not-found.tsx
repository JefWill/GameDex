import Link from "next/link";

export default function GameNotFound() {
  return (
    <section className="panel">
      <h1>Jogo não encontrado</h1>
      <p>Confira o endereço ou volte ao catálogo para procurar outro jogo.</p>
      <Link href="/catalogo">Voltar ao catálogo</Link>
    </section>
  );
}
