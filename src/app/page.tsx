import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedSupabase } from "../lib/supabase/server";

export default async function HomePage() {
  // Visitantes começam pelo login; o catálogo continua público.
  const session = await getAuthenticatedSupabase();
  if (session.status === "anonymous") redirect("/login");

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
