import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { login } from "../../features/auth/actions";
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
    <section className="panel">
      <h1>Entrar</h1>
      <p>{game ? "Entre para voltar aos detalhes e adicionar o jogo ao seu backlog." : "Use sua conta de demonstração para abrir o backlog privado."}</p>
      {!configured && <p className="notice">Configure o Supabase para liberar o acesso.</p>}
      {message && <p className="notice" role="alert">{message}</p>}
      <form action={login} className="login-form">
        {game && <input type="hidden" name="jogo" value={game} />}
        <label>
          E-mail
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Senha
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button className="primary-link" disabled={!configured}>Entrar</button>
      </form>
    </section>
  );
}
