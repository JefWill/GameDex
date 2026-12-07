"use client";

import { useActionState, useState } from "react";
import { login } from "./actions";

export function LoginForm({ game, configured, initialMessage }: {
  game: string | null;
  configured: boolean;
  initialMessage?: string;
}) {
  const [message, submit, pending] = useActionState(login, initialMessage ?? null);
  const [email, setEmail] = useState("");

  return (
    <>
      {message && <p className="notice" role="alert">{message}</p>}
      <form action={submit} className="login-form" aria-busy={pending}>
        {game && <input type="hidden" name="jogo" value={game} />}
        <label>
          E-mail
          <input name="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Senha
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button className="primary-link" disabled={!configured || pending}>{pending ? "Entrando…" : "Entrar"}</button>
      </form>
    </>
  );
}
