import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/site/PageIntro";
import { SAMPLE_ITINERARIES } from "@/lib/seoContent";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SAMPLE_ITINERARIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = SAMPLE_ITINERARIES.find((entry) => entry.slug === slug);
  if (!item) return { title: "Itinerary not found" };
  return {
    title: { absolute: item.metaTitle },
    description: item.metaDescription,
    alternates: { canonical: `/itineraries/${item.slug}` },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: `/itineraries/${item.slug}`,
      siteName: SITE_NAME,
      type: "article",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: item.title }],
    },
  };
}

export default async function ItineraryDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = SAMPLE_ITINERARIES.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: item.title,
    description: item.metaDescription,
    url: absoluteUrl(`/itineraries/${item.slug}`),
    itinerary: {
      "@type": "ItemList",
      itemListElement: item.dayByDay.map((step, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${step.day}: ${step.title}`,
        description: step.detail,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(tripSchema).replace(/</g, "\\u003c") }} />
      <PageIntro eyebrow={`${item.days} Days · ${item.pace} Pace`} title={item.title}>
        {item.summary}
      </PageIntro>

      <section className="container-page pb-20 space-y-10">
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <p className="text-sm text-ink-soft"><strong className="text-ink">Route stops:</strong> {item.stops.join(" → ")}</p>
          <p className="mt-1 text-sm text-ink-soft"><strong className="text-ink">Best months:</strong> {item.bestMonths}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={item.plannerHref} className="rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-ink hover:bg-sun-deep hover:text-white">
              Open this route in Smart Trip Planner
            </Link>
            <Link href="/destinations" className="rounded-full bg-mist px-5 py-2.5 text-sm font-semibold text-ink">
              Explore destinations
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-ink">Day-by-day plan</h2>
          {item.dayByDay.map((step) => (
            <div key={step.day} className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-lagoon">{step.day}</p>
              <h3 className="mt-1 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
