import { createClient } from "@/app/lib/supabase/client";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";

import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const url = req.nextUrl.clone();
console.log(session,'*******');

  // If no session and the request is not for /login, redirect to /login
  if (!session && !url.pathname.startsWith("/login")) {
    url.pathname = "/login";
    url.search = ""; // Clear any search parameters, just in case
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Ensure the middleware is only called for relevant paths.
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
