import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/PageIntro";
import { SAMPLE_ITINERARIES } from "@/lib/seoContent";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Sri Lanka Itineraries: 7, 10 & 14-Day Routes | Lanka Trip Studio" },
  description:
    "Browse 7-day, 10-day, and 14-day Sri Lanka itineraries with realistic driving times, best seasons, and 1-click customisation in our smart trip planner.",
  alternates: { canonical: "/itineraries" },
  openGraph: {
    title: "Sri Lanka Itineraries: 7, 10 & 14-Day Routes | Lanka Trip Studio",
    description:
      "Browse 7-day, 10-day, and 14-day Sri Lanka itineraries with realistic driving times and best seasons.",
    url: "/itineraries",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Sri Lanka Itineraries — Lanka Trip Studio" }],
  },
};

export default function ItinerariesHubPage() {
  return (
    <>
      <PageIntro
        eyebrow="Sri Lanka Itineraries"
        title="Day-by-day Sri Lanka routes by trip length"
      >
        Every route is paced around real Sri Lankan road times. Read the day-by-day plan or open it directly in the smart trip planner to make it yours.
      </PageIntro>

      <section className="container-page pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {SAMPLE_ITINERARIES.map((item) => (
            <article key={item.slug} className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-lagoon">{item.days} days · {item.pace}</p>
                <h2 className="mt-2 text-xl font-bold text-ink">
                  <Link href={`/itineraries/${item.slug}`} className="hover:underline">{item.title}</Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.summary}</p>
                <p className="mt-3 text-xs font-semibold text-ink">Stops: {item.stops.join(" → ")}</p>
                <p className="mt-1 text-xs text-ink-soft">Best months: {item.bestMonths}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
                <Link href={`/itineraries/${item.slug}`} className="rounded-full bg-mist px-4 py-2 text-ink hover:bg-mist/80">
                  View itinerary
                </Link>
                <Link href={item.plannerHref} className="rounded-full bg-sun px-4 py-2 text-ink hover:bg-sun-deep hover:text-white">
                  Customise in planner
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
