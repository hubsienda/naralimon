import { NextRequest, NextResponse } from "next/server";

/**
 * Until Naralimon launches its new activity, only the bilingual homepages
 * and bilingual Privacy, Cookies and Legal Notice pages are public.
 * Existing About, Contact, games and Stories implementations remain
 * available in the repository for future revision/reactivation.
 */
const INACTIVE_PUBLIC_PREFIXES = [
  "/nosotros",
  "/contacto",
  "/api/contact",
  "/representacion-comercial",
  "/intermediacion-alimentaria",
  "/aprovisionamiento",
  "/historias",
  "/klans",
  "/naralimon",
  "/en/about",
  "/en/contact",
  "/en/sales-representation",
  "/en/food-brokerage",
  "/en/sourcing",
  "/en/stories",
  "/en/klans",
  "/en/naralimon",
] as const;

function isInactivePath(pathname: string): boolean {
  return INACTIVE_PUBLIC_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix + "/"),
  );
}

export function middleware(request: NextRequest) {
  if (!isInactivePath(request.nextUrl.pathname)) return NextResponse.next();

  return new NextResponse("Not Found", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  // Next.js requires a static matcher array for build-time analysis.
  matcher: [
    "/nosotros/:path*",
    "/contacto/:path*",
    "/api/contact/:path*",
    "/representacion-comercial/:path*",
    "/intermediacion-alimentaria/:path*",
    "/aprovisionamiento/:path*",
    "/historias/:path*",
    "/klans/:path*",
    "/naralimon/:path*",
    "/en/about/:path*",
    "/en/contact/:path*",
    "/en/sales-representation/:path*",
    "/en/food-brokerage/:path*",
    "/en/sourcing/:path*",
    "/en/stories/:path*",
    "/en/klans/:path*",
    "/en/naralimon/:path*",
  ],
};
