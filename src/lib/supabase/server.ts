import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { authCookieOptions, getSupabaseConfig } from "./config";

export async function createSupabaseServerClient({ writeCookies = false } = {}) {
  const config = getSupabaseConfig();
  if (!config) return null;

  const cookieStore = await cookies();

  return createServerClient(config.url, config.publishableKey, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        // Ações escrevem a sessão. O middleware renova os cookies antes da leitura.
        if (!writeCookies) return;
        for (const { name, value, options } of cookiesToSet) {
          cookieStore.set(name, value, options);
        }
      },
    },
  });
}

export async function getAuthenticatedSupabase({ writeCookies = false } = {}) {
  const supabase = await createSupabaseServerClient({ writeCookies });
  if (!supabase) return null;

  const { data: { user }, error } = await supabase.auth.getUser();
  return error || !user ? null : { supabase, user };
}
