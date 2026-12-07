"use client";

import { useActionState, useState } from "react";
import { signup } from "./actions";
import { MIN_PASSWORD_LENGTH } from "./model";

export function SignupForm({ game, configured }: { game: string | null; configured: boolean }) {
  const [result, submit, pending] = useActionState(signup, null);
  const [email, setEmail] = useState("");

  return (
    <>
      {result && <p className="notice" role={result.status === "error" ? "alert" : "status"}>{result.message}</p>}
      <form action={submit} className="login-form" aria-busy={pending}>
        {game && <input type="hidden" name="jogo" value={game} />}
        <label>
          E-mail
          <input name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Senha (mínimo de {MIN_PASSWORD_LENGTH} caracteres)
          <input name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required />
        </label>
        <label>
          Repita a senha
          <input name="confirmation" type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required />
        </label>
        <button className="primary-link" disabled={!configured || pending}>{pending ? "Criando…" : "Criar conta"}</button>
      </form>
    </>
  );
}
