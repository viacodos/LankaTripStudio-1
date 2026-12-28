import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/PageIntro";
import { TRAVEL_GUIDES } from "@/lib/seoContent";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Sri Lanka Travel Guides: Seasons, Transport & Visas | Lanka Trip Studio" },
  description:
    "Practical, fact-checked Sri Lanka travel guides covering best months to visit, ideal trip length, driving times, and official ETA entry rules.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Sri Lanka Travel Guides: Seasons, Transport & Visas | Lanka Trip Studio",
    description:
      "Practical Sri Lanka travel guides covering best months to visit, trip length, driving times, and ETA entry rules.",
    url: "/guides",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Sri Lanka Travel Guides — Lanka Trip Studio" }],
  },
};

export default function GuidesHubPage() {
  return (
    <>
      <PageIntro eyebrow="Sri Lanka Guides" title="Practical Sri Lanka planning guides">
        Clear, direct answers on seasons, trip length, getting around, and official entry rules before you build your route.
      </PageIntro>

      <section className="container-page pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {TRAVEL_GUIDES.map((guide) => (
            <article key={guide.slug} className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold text-ink-soft">Updated {guide.updatedAt}</p>
              <h2 className="mt-1 text-xl font-bold text-ink">
                <Link href={`/guides/${guide.slug}`} className="hover:underline">{guide.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{guide.directAnswer}</p>
              <div className="mt-4">
                <Link href={`/guides/${guide.slug}`} className="text-sm font-bold text-lagoon hover:underline">
                  Read full guide →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
