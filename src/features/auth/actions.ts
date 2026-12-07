"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { authUnavailableMessage } from "../../lib/supabase/config";
import { isGameId } from "../catalog/game-id";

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

export async function logout() {
  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/backlog?erro=saida");

  redirect("/login");
}
