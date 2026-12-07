"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAuthenticatedSupabase } from "../../lib/supabase/server";
import { authUnavailableMessage } from "../../lib/supabase/config";
import { isGameId } from "../catalog/game-id";
import { type BacklogActionResult, isBacklogEntryId, isBacklogStatus } from "./model";

export async function addBacklogGame(_: BacklogActionResult | null, formData: FormData): Promise<BacklogActionResult> {
  const gameId = formData.get("jogo");
  if (!isGameId(gameId)) return { status: "error", message: "Jogo inválido." };

  const session = await getAuthenticatedSupabase({ writeCookies: true });
  if (session.status === "anonymous") redirect(`/login?jogo=${encodeURIComponent(gameId)}`);
  if (session.status === "unavailable") return { status: "error", message: authUnavailableMessage };

  const { error } = await session.supabase.from("backlog_entries")
    .insert({ user_id: session.user.id, game_id: gameId });

  if (error?.code === "23505") {
    return { status: "notice", message: "Este jogo já está no backlog. O status atual foi mantido." };
  }
  if (error?.code === "23503") return { status: "error", message: "O jogo não está mais disponível no catálogo." };
  if (error) return { status: "error", message: "Não foi possível adicionar o jogo. Tente novamente." };

  revalidatePath("/backlog");
  return { status: "success", message: "Jogo adicionado ao backlog como Quero Jogar." };
}

export async function updateBacklogStatus(_: BacklogActionResult | null, formData: FormData): Promise<BacklogActionResult> {
  const session = await getAuthenticatedSupabase({ writeCookies: true });
  if (session.status === "anonymous") redirect("/login");
  if (session.status === "unavailable") return { status: "error", message: authUnavailableMessage };

  const entryId = formData.get("item");
  const status = formData.get("status");
  if (!isBacklogEntryId(entryId) || !isBacklogStatus(status)) {
    return { status: "error", message: "Escolha um item e um status válidos." };
  }

  const { data, error } = await session.supabase.from("backlog_entries")
    .update({ status }).eq("id", entryId).eq("user_id", session.user.id).select("id").maybeSingle();

  if (error) return { status: "error", message: "Não foi possível atualizar o status. Tente novamente." };
  if (!data) return { status: "error", message: "Item indisponível no seu backlog." };

  revalidatePath("/backlog");
  return { status: "success", message: "Status atualizado." };
}

export async function removeBacklogGame(_: BacklogActionResult | null, formData: FormData): Promise<BacklogActionResult> {
  const session = await getAuthenticatedSupabase({ writeCookies: true });
  if (session.status === "anonymous") redirect("/login");
  if (session.status === "unavailable") return { status: "error", message: authUnavailableMessage };

  const entryId = formData.get("item");
  if (!isBacklogEntryId(entryId)) return { status: "error", message: "Item inválido." };

  const { data, error } = await session.supabase.from("backlog_entries")
    .delete().eq("id", entryId).eq("user_id", session.user.id).select("id").maybeSingle();

  if (error) return { status: "error", message: "Não foi possível remover o jogo. Tente novamente." };
  if (!data) return { status: "error", message: "Item indisponível no seu backlog." };

  revalidatePath("/backlog");
  return { status: "success", message: "Jogo removido do backlog." };
}
