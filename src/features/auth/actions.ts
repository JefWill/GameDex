"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { authUnavailableMessage } from "../../lib/supabase/config";
import { isGameId } from "../catalog/game-id";
import { MIN_PASSWORD_LENGTH, type SignupResult } from "./model";

export async function login(_: string | null, formData: FormData): Promise<string> {
  const email = formData.get("email");
  const password = formData.get("password");
  const requestedGame = formData.get("jogo");
  const game = isGameId(requestedGame) ? requestedGame : null;

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return "Preencha o e-mail e a senha.";
  }

  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) return authUnavailableMessage;

  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error?.code === "invalid_credentials") return "E-mail ou senha incorretos.";
  if (error) return authUnavailableMessage;

  redirect(game ? `/jogos/${encodeURIComponent(game)}` : "/backlog");
}

const signupErrors: Record<string, string> = {
  user_already_exists: "Este e-mail já tem uma conta. Use a tela de entrada.",
  email_exists: "Este e-mail já tem uma conta. Use a tela de entrada.",
  weak_password: "Escolha uma senha mais forte.",
  email_address_invalid: "Use um endereço de e-mail válido.",
  email_address_not_authorized: "Não é possível enviar a confirmação para este e-mail no momento.",
  over_email_send_rate_limit: "Muitos e-mails enviados. Aguarde alguns minutos e tente novamente.",
  over_request_rate_limit: "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
  signup_disabled: "A criação de contas está desativada.",
};

export async function signup(_: SignupResult | null, formData: FormData): Promise<SignupResult> {
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmation = formData.get("confirmation");
  const requestedGame = formData.get("jogo");
  const game = isGameId(requestedGame) ? requestedGame : null;

  if (typeof email !== "string" || !email.trim() || typeof password !== "string") {
    return { status: "error", message: "Preencha o e-mail e a senha." };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return { status: "error", message: `Use uma senha com pelo menos ${MIN_PASSWORD_LENGTH} caracteres.` };
  }
  if (password !== confirmation) return { status: "error", message: "As senhas não são iguais." };

  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) return { status: "error", message: authUnavailableMessage };

  const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
  if (error) {
    return { status: "error", message: signupErrors[error.code ?? ""] ?? authUnavailableMessage };
  }
  // Sem sessão, o Supabase está exigindo a confirmação por e-mail.
  if (!data.session) {
    return { status: "confirm", message: "Confira seu e-mail e abra o link de confirmação. Depois, entre na sua conta." };
  }

  redirect(game ? `/jogos/${encodeURIComponent(game)}` : "/backlog");
}

export async function logout() {
  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/backlog?erro=saida");

  redirect("/login");
}
