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
  matcher: INACTIVE_PUBLIC_PREFIXES.map((prefix) => `${prefix}/:path*`),
};
