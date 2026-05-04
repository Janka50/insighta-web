import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const publicRoutes = ["/login", "/auth/callback"];
  if (publicRoutes.some(r => pathname.startsWith(r))) return NextResponse.next();
  const token = request.cookies.get("access_token")?.value;
  const hasSession = token || request.headers.get("authorization");
  if (!hasSession) return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*", "/profiles/:path*", "/admin/:path*"] };