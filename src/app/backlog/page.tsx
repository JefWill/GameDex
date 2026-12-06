import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logout } from "../../features/auth/actions";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Backlog" };
export const dynamic = "force-dynamic";

export default async function BacklogPage({ searchParams }: {
  searchParams: Promise<{ erro?: string | string[] }>;
}) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login");

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");

  const { erro } = await searchParams;

  return (
    <section className="panel">
      <h1>Backlog</h1>
      <p>Sessão ativa para {user.email}.</p>
      {erro === "saida" && <p className="notice" role="alert">Não foi possível encerrar a sessão. Tente novamente.</p>}
      <form action={logout}>
        <button className="primary-link">Sair</button>
      </form>
      <p className="notice">
        <strong>Em preparação.</strong> A lista e a organização dos jogos serão disponibilizadas nas próximas entregas.
      </p>
      <p>Status previstos</p>
      <ul className="status-list">
        <li>Quero Jogar</li>
        <li>Jogando</li>
        <li>Zerado</li>
      </ul>
    </section>
  );
}
