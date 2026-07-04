import { NextResponse } from "next/server";

import { syncUserFromAuth } from "@/lib/auth/users";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=missing_code`);
  }

  const supabase = createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(`${origin}/login?error=auth`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/login?error=missing_email`);
  }

  try {
    await syncUserFromAuth(user);
  } catch {
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/login?error=sync_failed`);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
