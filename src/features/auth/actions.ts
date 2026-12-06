"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";
import { isGameId } from "../catalog/game-id";

export async function login(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const requestedGame = formData.get("jogo");
  const game = isGameId(requestedGame) ? requestedGame : null;
  const gameQuery = game ? `&jogo=${encodeURIComponent(game)}` : "";

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    redirect(`/login?erro=campos${gameQuery}`);
  }

  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect(`/login?erro=indisponivel${gameQuery}`);

  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error?.code === "invalid_credentials") redirect(`/login?erro=credenciais${gameQuery}`);
  if (error) redirect(`/login?erro=indisponivel${gameQuery}`);

  redirect(game ? `/jogos/${encodeURIComponent(game)}` : "/backlog");
}

export async function logout() {
  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/backlog?erro=saida");

  redirect("/login");
}
