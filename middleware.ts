import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const hasAccess = request.cookies.get("apology_access");

  if (!hasAccess && request.nextUrl.pathname === "/apology") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/apology"],
};
