import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuthenticatedSupabase } from "../lib/supabase/server";

const featuredGames = [
  { id: "celeste", title: "Celeste" },
  { id: "hades", title: "Hades" },
  { id: "tunic", title: "Tunic" },
  { id: "portal-2", title: "Portal 2" },
];

export default async function HomePage() {
  // Visitantes começam pelo login; o catálogo continua público.
  const session = await getAuthenticatedSupabase();
  if (session.status === "anonymous") redirect("/login");

  return (
    <>
      <section className="home">
        <h1>GameDex</h1>
        <p className="intro">
          Descubra jogos e organize seu backlog em Quero Jogar, Jogando e Zerado.
        </p>
        <div className="home-links">
          <Link className="primary-link" href="/catalogo">Abrir catálogo</Link>
          <Link className="secondary-button" href="/backlog">Ver backlog</Link>
        </div>
      </section>
      <section className="home-featured">
        <h2>Explore o catálogo</h2>
        <ul className="catalog-grid">
          {featuredGames.map((game) => (
            <li key={game.id}>
              <Link className="catalog-card" href={`/jogos/${game.id}`}>
                <Image
                  className="catalog-card-cover"
                  src={`/images/${game.id}.jpg`}
                  alt=""
                  width={240}
                  height={360}
                  sizes="(max-width: 699px) 45vw, (max-width: 1150px) 22vw, 254px"
                />
                <span className="catalog-card-info"><strong>{game.title}</strong></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
