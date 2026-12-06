import Link from "next/link";

export default function HomePage() {
  return (
    <section className="panel home">
      <h1>GameDex</h1>
      <p className="intro">
        Um catálogo para descobrir jogos e um backlog pessoal para acompanhar o que você quer jogar, está jogando ou já zerou.
      </p>
      <div className="home-links">
        <Link className="primary-link" href="/catalogo">Abrir catálogo</Link>
        <Link href="/backlog">Ver backlog</Link>
      </div>
    </section>
  );
}
