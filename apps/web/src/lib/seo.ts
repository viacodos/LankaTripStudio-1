export const SITE_NAME = "Lanka Trip Studio";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lankatripstudio.com"
).replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = "/images/opt/hero-sigiriya-1280.webp";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function organizationGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/images/logo.jpeg"),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/plan#app`,
        name: `${SITE_NAME} Smart Trip Planner`,
        url: absoluteUrl("/plan"),
        applicationCategory: "TravelApplication",
        operatingSystem: "Any",
        description:
          "Interactive Sri Lanka trip planner that builds day-by-day routes from real driving distances, pace preferences, and interests.",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
