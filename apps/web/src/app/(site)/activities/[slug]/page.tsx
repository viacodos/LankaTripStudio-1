import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { getActivity, isSlug } from "@/lib/travel";
import { photo } from "@/lib/travelShared";
import { ActivityDetailView } from "@/components/travel/views/ActivityDetailView";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isSlug(slug)) return {};
  const item = await getActivity(slug).catch(() => null);
  if (!item) return { title: "Activity not found" };
  const description = (item.description[0] ?? item.summary).slice(0, 158);
  return { title: `${item.title} — ${item.destinations.map((d) => d.name).join(", ")}`, description,
    alternates: { canonical: `/activities/${item.slug}` },
    openGraph: { title: item.title, description, images: item.images[0] ? [photo(item.images[0], "lg")] : undefined } };
}

export default function ActivityPage({ params }: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-mist" />}><ActivityView params={params} /></Suspense>;
}

async function ActivityView({ params }: Props) {
  // Always rendered at request time (data comes from the API), then cached for a minute.
  await connection();
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const item = await getActivity(slug);
  if (!item) notFound();
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Activities", path: "/activities" },
    { name: item.title, path: `/activities/${item.slug}` },
  ]);
  const activitySchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: item.title,
    description: (item.description[0] ?? item.summary).slice(0, 300),
    url: absoluteUrl(`/activities/${item.slug}`),
    ...(item.images[0] ? { image: absoluteUrl(photo(item.images[0], "lg")) } : {}),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(activitySchema).replace(/</g, "\\u003c") }} />
      <ActivityDetailView item={item} />
    </>
  );
}
