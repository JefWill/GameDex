import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SignupForm } from "../../features/auth/signup-form";
import { isGameId } from "../../features/catalog/game-id";
import { getSupabaseConfig } from "../../lib/supabase/config";
import { getAuthenticatedSupabase } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Criar conta" };

export default async function SignupPage({ searchParams }: {
  searchParams: Promise<{ jogo?: string | string[] }>;
}) {
  const { jogo } = await searchParams;
  const game = isGameId(jogo) ? jogo : null;
  const session = await getAuthenticatedSupabase();
  if (session.status === "authenticated") redirect(game ? `/jogos/${encodeURIComponent(game)}` : "/backlog");

  return (
    <section className="panel auth-card">
      <h1>Criar conta</h1>
      <p>Descubra jogos no GameDex e crie sua conta para montar um backlog pessoal.</p>
      <SignupForm game={game} configured={Boolean(getSupabaseConfig())} />
      <p>Já tem conta? <Link href={game ? `/login?jogo=${encodeURIComponent(game)}` : "/login"}>Entrar</Link></p>
    </section>
  );
}
