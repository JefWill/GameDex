import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="panel">
      <h1>Página não encontrada</h1>
      <p>Confira o endereço ou volte ao início para continuar.</p>
      <Link href="/">Voltar ao início</Link>
    </section>
  );
}
