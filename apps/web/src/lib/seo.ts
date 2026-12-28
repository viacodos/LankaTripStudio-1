export const SITE_NAME = "Lanka Trip Studio";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lankatripstudio.com"
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = "/images/opt/hero-sigiriya-1280.webp";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}
