import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { authCookieOptions, getSupabaseConfig } from "./lib/supabase/config";
import { isGameId } from "./features/catalog/game-id";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/jogos/")) {
    const segment = request.nextUrl.pathname.slice("/jogos/".length);
    let canonical: string;
    try {
      canonical = decodeURIComponent(segment).toLowerCase();
    } catch {
      return invalidGameId();
    }
    if (!isGameId(canonical)) return invalidGameId();

    if (segment !== canonical) {
      const url = request.nextUrl.clone();
      url.pathname = `/jogos/${canonical}`;
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });
  const config = getSupabaseConfig();
  if (!config) return response;

  const supabase = createServerClient(config.url, config.publishableKey, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, cacheHeaders) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });

        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }

        for (const [name, value] of Object.entries(cacheHeaders)) {
          response.headers.set(name, value);
        }
      },
    },
  });

  await supabase.auth.getClaims();
  return response;
}

function invalidGameId() {
  return new NextResponse("Jogo não encontrado.", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const config = { matcher: ["/backlog/:path*", "/login", "/jogos/:id"] };
