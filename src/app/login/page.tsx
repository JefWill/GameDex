import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "../../features/auth/login-form";
import { isGameId } from "../../features/catalog/game-id";
import { authUnavailableMessage, getSupabaseConfig } from "../../lib/supabase/config";
import { getAuthenticatedSupabase } from "../../lib/supabase/server";

export const metadata: Metadata = { title: "Entrar" };

const messages = new Map([
  ["campos", "Preencha o e-mail e a senha."],
  ["credenciais", "E-mail ou senha incorretos."],
  ["indisponivel", authUnavailableMessage],
]);

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ erro?: string | string[]; jogo?: string | string[] }>;
}) {
  const { erro, jogo } = await searchParams;
  const game = isGameId(jogo) ? jogo : null;
  const configured = Boolean(getSupabaseConfig());
  const session = await getAuthenticatedSupabase();
  if (session.status === "authenticated") redirect(game ? `/jogos/${encodeURIComponent(game)}` : "/backlog");
  const message = session.status === "unavailable" && configured
    ? authUnavailableMessage
    : typeof erro === "string" ? messages.get(erro) : undefined;

  return (
    <section className="panel auth-card">
      <h1>Entrar</h1>
      <p>O GameDex reúne um catálogo de jogos e seu backlog pessoal.</p>
      {game && <p>Entre para voltar aos detalhes e adicionar o jogo ao seu backlog.</p>}
      {!configured && <p className="notice">Configure o Supabase para liberar o acesso.</p>}
      <LoginForm game={game} configured={configured} initialMessage={message} />
      <p>Ainda não tem conta? <Link href={game ? `/cadastro?jogo=${encodeURIComponent(game)}` : "/cadastro"}>Criar conta</Link></p>
      <p><Link href="/catalogo">Ver o catálogo sem entrar</Link></p>
    </section>
  );
}
