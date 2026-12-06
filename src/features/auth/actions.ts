"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../../lib/supabase/server";

export async function login(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    redirect("/login?erro=campos");
  }

  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect("/login?erro=indisponivel");

  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error?.code === "invalid_credentials") redirect("/login?erro=credenciais");
  if (error) redirect("/login?erro=indisponivel");

  redirect("/backlog");
}

export async function logout() {
  const supabase = await createSupabaseServerClient({ writeCookies: true });
  if (!supabase) redirect("/login");

  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) redirect("/backlog?erro=saida");

  redirect("/login");
}
