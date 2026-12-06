"use server";

import { redirect } from "next/navigation";
import { getAuthenticatedSupabase } from "../../lib/supabase/server";
import { readCatalogFilters, searchGames } from "../catalog/catalog";
import type { CatalogSearchResult } from "../catalog/model";

export async function searchBacklogGames(_: CatalogSearchResult | null, formData: FormData): Promise<CatalogSearchResult> {
  const session = await getAuthenticatedSupabase({ writeCookies: true });
  if (!session) redirect("/login");

  return searchGames(readCatalogFilters(formData), { titleRequired: true });
}
