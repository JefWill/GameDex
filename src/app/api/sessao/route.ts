import { getAuthenticatedSupabase } from "../../../lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAuthenticatedSupabase({ writeCookies: true });
  return Response.json(
    { status: session.status },
    { status: session.status === "unavailable" ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}
