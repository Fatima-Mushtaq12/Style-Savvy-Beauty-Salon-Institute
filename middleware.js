import { NextResponse } from "next/server";

/* Protects the admin area: anyone hitting /admin/* without a session cookie is
 * redirected to the login screen. Real authorization is still enforced
 * server-side in every /api route (Firebase token in live mode).
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname.startsWith("/admin/login");
  const authed =
    request.cookies.has("ml_admin") || request.cookies.has("ml_demo_admin");

  if (pathname.startsWith("/admin") && !isLogin && !authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Already signed in but sitting on the login page → go to dashboard
  if (isLogin && authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
