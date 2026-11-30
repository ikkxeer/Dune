import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, negotiateLocale } from "@/i18n/config";

/** Preserves the requested locale for global errors and redirects bare paths (`/`, `/archive`) to the visitor's language. */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path !== "/" && path !== "/archive") {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-dune-locale", path.split("/")[1] ?? "");
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const saved = request.cookies.get("dune:lang")?.value;
  const lang = isLocale(saved) ? saved : negotiateLocale(request.headers.get("accept-language")) ?? DEFAULT_LOCALE;
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: ["/", "/archive", "/es/:path+", "/en/:path+"] };
