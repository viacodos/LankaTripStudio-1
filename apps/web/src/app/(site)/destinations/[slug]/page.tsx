import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { getDestination, isSlug } from "@/lib/travel";
import { photo } from "@/lib/travelShared";
import { getCars } from "@/lib/cars";
import { DestinationDetailView } from "@/components/travel/views/DestinationDetailView";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isSlug(slug)) return {};
  const place = await getDestination(slug).catch(() => null);
  if (!place) return { title: "Destination not found" };
  const description = `${place.tagline}. ${place.story[0] ?? ""}`.slice(0, 158);
  return {
    title: `${place.name}, Sri Lanka — things to do & where to stay`, description,
    alternates: { canonical: `/destinations/${place.slug}` },
    openGraph: { title: `${place.name}, Sri Lanka`, description, images: place.gallery[0] ? [photo(place.gallery[0], "lg")] : undefined },
  };
}

export default function DestinationPage({ params }: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-mist" />}><DestinationView params={params} /></Suspense>;
}

async function DestinationView({ params }: Props) {
  // Always rendered at request time (data comes from the API), then cached for a minute.
  await connection();
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const [place, cars] = await Promise.all([getDestination(slug), getCars().catch(() => null)]);
  if (!place) notFound();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: place.name, path: `/destinations/${place.slug}` },
  ]);
  const destinationSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: `${place.name}, Sri Lanka`,
    description: `${place.tagline}. ${place.story[0] ?? ""}`.slice(0, 300),
    url: absoluteUrl(`/destinations/${place.slug}`),
    ...(place.gallery[0] ? { image: absoluteUrl(photo(place.gallery[0], "lg")) } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(destinationSchema).replace(/</g, "\\u003c") }} />
      <DestinationDetailView place={place} cars={cars} />
    </>
  );
}
