import { NextRequest, NextResponse } from "next/server";

const STATIC_EXT_RE = /\.[a-z0-9]+$/i;
const INDEX_PATH_RE = /\/index\.(?:html?|php|aspx?)$/i;

/**
 * Single-hop canonical redirect middleware:
 * - http -> https (outside local dev)
 * - www -> non-www
 * - uppercase path -> lowercase
 * - /index.html -> /
 * - non-slash -> trailing slash
 * Excludes /api, /_next, /sitemap.xml, /robots.txt, /manifest.webmanifest, and static files.
 */
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;

  if (
    pathname.startsWith("/api/") ||
    pathname === "/api" ||
    pathname.startsWith("/_next/") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest"
  ) {
    return NextResponse.next();
  }

  const isStaticFile = STATIC_EXT_RE.test(pathname) && !INDEX_PATH_RE.test(pathname);
  if (isStaticFile) {
    return NextResponse.next();
  }

  const hostHeader =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    url.host;
  const hostNoPort = hostHeader.split(":")[0].toLowerCase();
  const isLocal =
    hostNoPort === "localhost" ||
    hostNoPort === "127.0.0.1" ||
    hostNoPort.endsWith(".local");

  const protoHeader = request.headers.get("x-forwarded-proto");
  const currentProto = protoHeader
    ? protoHeader.split(",")[0].trim().toLowerCase()
    : url.protocol.replace(":", "").toLowerCase();

  let needsRedirect = false;

  // 1. http -> https (production / non-local)
  if (!isLocal && currentProto !== "https") {
    url.protocol = "https:";
    needsRedirect = true;
  }

  // 2. www -> non-www
  if (hostNoPort.startsWith("www.")) {
    url.host = hostHeader.replace(/^www\./i, "");
    needsRedirect = true;
  }

  // 3. Index paths, uppercase, and missing trailing slash
  let nextPath = pathname;
  if (INDEX_PATH_RE.test(nextPath)) {
    nextPath = nextPath.replace(INDEX_PATH_RE, "/") || "/";
  }
  if (nextPath !== nextPath.toLowerCase()) {
    nextPath = nextPath.toLowerCase();
  }
  if (nextPath !== "/" && !nextPath.endsWith("/")) {
    nextPath = `${nextPath}/`;
  }

  if (nextPath !== pathname) {
    url.pathname = nextPath;
    needsRedirect = true;
  }

  if (needsRedirect) {
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api/|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest).*)",
  ],
};
