import { createServerClient } from "@supabase/ssr";
import { isAuthSessionMissingError } from "@supabase/supabase-js";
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

const invalidSessionCodes = new Set([
  "bad_jwt", "session_not_found", "session_expired", "refresh_token_not_found",
  "refresh_token_already_used", "user_not_found",
]);

export async function getAuthenticatedSupabase({ writeCookies = false } = {}) {
  const supabase = await createSupabaseServerClient({ writeCookies });
  if (!supabase) return { status: "unavailable" } as const;

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error && !isAuthSessionMissingError(error) && error.status !== 401 &&
      !(error.code && invalidSessionCodes.has(error.code))) {
    return { status: "unavailable" } as const;
  }
  if (error || !user) return { status: "anonymous" } as const;
  return { status: "authenticated", supabase, user } as const;
}
