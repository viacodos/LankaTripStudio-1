import type { Metadata } from "next";
import { Preloader } from "@/components/site/Preloader";
import { Hero } from "@/components/home/Hero";
import { Steps } from "@/components/home/Steps";
import { Destinations } from "@/components/home/Destinations";
import { Ways } from "@/components/home/Ways";
import { Why } from "@/components/home/Why";
import { Partners } from "@/components/home/Partners";
import { HelpCloud } from "@/components/home/HelpCloud";
import { TravelHub } from "@/components/home/TravelHub";
import { Suspense } from "react";
import { DEFAULT_OG_IMAGE, SITE_NAME, organizationGraphJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Sri Lanka Trip Planner | Custom Itineraries | Lanka Trip Studio" },
  description:
    "Plan a calm, well-paced Sri Lanka trip around your interests and dates. Day-by-day routes built from real distances, plus hand-picked stays and activities.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Sri Lanka Trip Planner | Custom Itineraries | Lanka Trip Studio",
    description:
      "Plan a calm, well-paced Sri Lanka trip around your interests and dates. Day-by-day routes built from real distances, plus hand-picked stays and activities.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Sri Lanka Trip Planner — Lanka Trip Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Trip Planner | Custom Itineraries | Lanka Trip Studio",
    description:
      "Plan a calm, well-paced Sri Lanka trip around your interests and dates.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  const schema = organizationGraphJsonLd();
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/opt/hero-bg-1280.webp"
        imageSrcSet="/images/opt/hero-bg-640.webp 640w, /images/opt/hero-bg-1280.webp 1280w, /images/opt/hero-bg-1920.webp 1920w"
        imageSizes="100vw"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Preloader />
      <Hero />
      <Steps />
      <Destinations />
      <Ways />
      <Suspense fallback={null}><TravelHub /></Suspense>
      <Why />
      <Partners />
      <HelpCloud />
    </>
  );
}
