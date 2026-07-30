import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // Where to land after sign-in; only allow same-site relative paths
  const rawNext = searchParams.get("next") ?? "/";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Enforce college domain server-side — the `hd` hint sent to Google
      // only pre-filters the account picker and can be bypassed.
      const email = data.user.email?.toLowerCase() ?? "";
      if (!email.endsWith("@nith.ac.in")) {
        await supabase.auth.signOut();
        return NextResponse.redirect(`${origin}${next}?auth_error=domain`);
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}${next}?auth_error=failed`);
}
