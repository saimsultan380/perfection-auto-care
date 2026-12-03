/**
 * Shared SEO configuration helpers (App Router, Next.js 15).
 * Ensures canonical URLs are consistently https, non-www, lowercase, and trailing-slashed.
 */

const rawOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://perfectionautocares.com");

export const SITE_ORIGIN = rawOrigin
  .replace(/^http:\/\//i, "https://")
  .replace(/^(https:\/\/)www\./i, "$1")
  .replace(/\/+$/, "");

export const isPreviewEnvironment =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_NOINDEX === "true";

/**
 * Formats a clean canonical URL: https://domain.com/path/ (always trailing slash, no query params).
 */
export function canonicalUrl(pathname = "/"): string {
  const clean = pathname.split("?")[0].split("#")[0].toLowerCase();
  if (!clean || clean === "/") {
    return `${SITE_ORIGIN}/`;
  }
  const normalized = clean.startsWith("/") ? clean : `/${clean}`;
  return `${SITE_ORIGIN}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}
