import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/site/PageIntro";
import { PlannerWizard } from "@/components/plan/PlannerWizard";
import { Skeleton } from "@/components/ui/Feedback";
import { T } from "@/lib/i18n";
import { DEFAULT_OG_IMAGE, SITE_NAME, breadcrumbJsonLd } from "@/lib/seo";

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
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
      />
      <PageIntro compact eyebrow={<T k="plan.eyebrow" />} title={<T k="plan.title" />}>
        <T k="plan.intro" />
      </PageIntro>
      <Suspense fallback={<div className="container-page py-16"><Skeleton className="h-[32rem]" /></div>}>
        <PlannerWizard />
      </Suspense>
    </>
  );
}
