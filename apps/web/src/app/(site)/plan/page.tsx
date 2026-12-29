import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/site/PageIntro";
import { PlannerWizard } from "@/components/plan/PlannerWizard";
import { Skeleton } from "@/components/ui/Feedback";
import { T } from "@/lib/i18n";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import { PLANNER_FAQS, SAMPLE_ITINERARIES } from "@/lib/seoContent";

export const metadata: Metadata = {
  title: { absolute: "Plan a Trip to Sri Lanka | Free Trip Planner | Lanka Trip Studio" },
  description:
    "Build a custom Sri Lanka itinerary in minutes. Pick your dates, pace and interests for a day-by-day route with real driving times and hand-picked stays.",
  alternates: { canonical: "/plan" },
  openGraph: {
    title: "Plan a Trip to Sri Lanka | Free Trip Planner | Lanka Trip Studio",
    description:
      "Build a custom Sri Lanka itinerary in minutes. Pick your dates, pace and interests for a day-by-day route with real driving times.",
    url: "/plan",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Plan a Trip to Sri Lanka — Lanka Trip Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan a Trip to Sri Lanka | Free Trip Planner",
    description: "Build a custom Sri Lanka itinerary in minutes around your pace and interests.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function PlanPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Plan your trip", path: "/plan" },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PLANNER_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} Smart Trip Planner`,
    url: absoluteUrl("/plan"),
    applicationCategory: "TravelApplication",
    operatingSystem: "Any",
    description: "Free Sri Lanka trip planner building day-by-day routes from real road distances and travel pace.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <PageIntro compact eyebrow={<T k="plan.eyebrow" />} title={<T k="plan.title" />}>
        <T k="plan.intro" />
      </PageIntro>
      <Suspense fallback={<div className="container-page py-16"><Skeleton className="h-[32rem]" /></div>}>
        <PlannerWizard />
      </Suspense>

      <section className="border-t border-black/10 bg-white py-16">
        <div className="container-page space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-ink">How the Lanka Trip Studio smart planner works</h2>
            <p className="mt-3 text-ink-soft leading-relaxed">
              Choose your trip dates (3 to 31 days), travel pace (relaxed, balanced, or packed), and interests across heritage, wildlife, beaches, tea country, and food. The planner orders Sri Lanka stops using real road distances so you spend less time in transit and more time exploring.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-ink">Sample Sri Lanka routes you can customise</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {SAMPLE_ITINERARIES.map((item) => (
                <article key={item.slug} className="rounded-2xl border border-black/10 bg-mist/40 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-lagoon">{item.days} days · {item.pace}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">
                    <Link href={`/itineraries/${item.slug}`} className="hover:underline">{item.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
                  <p className="mt-3 text-xs font-medium text-ink">Stops: {item.stops.join(" → ")}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                    <Link href={`/itineraries/${item.slug}`} className="text-lagoon hover:underline">Read day-by-day</Link>
                    <Link href={item.plannerHref} className="text-ink hover:underline">Open in planner →</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              {PLANNER_FAQS.map((item) => (
                <div key={item.q} className="rounded-2xl border border-black/10 bg-mist/30 p-5">
                  <dt className="font-bold text-ink">{item.q}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
