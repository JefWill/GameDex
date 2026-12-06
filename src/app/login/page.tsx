import type { Metadata } from "next";
import { login } from "../../features/auth/actions";
import { getSupabaseConfig } from "../../lib/supabase/config";

export const metadata: Metadata = { title: "Entrar" };

const messages = new Map([
  ["campos", "Preencha o e-mail e a senha."],
  ["credenciais", "E-mail ou senha incorretos."],
  ["indisponivel", "O serviço de autenticação está indisponível. Tente novamente mais tarde."],
]);

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ erro?: string | string[] }>;
}) {
  const { erro } = await searchParams;
  const configured = Boolean(getSupabaseConfig());
  const message = typeof erro === "string" ? messages.get(erro) : undefined;

  return (
    <section className="panel">
      <h1>Entrar</h1>
      <p>Use sua conta de demonstração para abrir o backlog privado.</p>
      {!configured && <p className="notice">Configure o Supabase para liberar o acesso.</p>}
      {message && <p className="notice" role="alert">{message}</p>}
      <form action={login} className="login-form">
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
