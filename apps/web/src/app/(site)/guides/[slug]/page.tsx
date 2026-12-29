import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/site/PageIntro";
import { TRAVEL_GUIDES } from "@/lib/seoContent";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TRAVEL_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = TRAVEL_GUIDES.find((entry) => entry.slug === slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
      siteName: SITE_NAME,
      type: "article",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: guide.title }],
    },
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = TRAVEL_GUIDES.find((entry) => entry.slug === slug);
  if (!guide) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    dateModified: guide.updatedAt,
    author: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <PageIntro eyebrow={`Sri Lanka Guide · Updated ${guide.updatedAt}`} title={guide.title}>
        {guide.directAnswer}
      </PageIntro>

      <article className="container-page pb-20 space-y-8 max-w-4xl">
        {guide.table && (
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-mist text-ink">
                <tr>
                  {guide.table.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-bold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {guide.table.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 text-ink-soft">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {guide.sections.map((section) => (
          <section key={section.heading} className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-bold text-ink">{section.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{section.body}</p>
          </section>
        ))}

        {guide.sourceNote && (
          <p className="text-xs text-ink-soft">{guide.sourceNote}</p>
        )}

        <div className="flex flex-wrap gap-3">
          <Link href={guide.plannerHref} className="rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-ink hover:bg-sun-deep hover:text-white">
            Plan your Sri Lanka trip
          </Link>
          <Link href="/itineraries" className="rounded-full bg-mist px-5 py-2.5 text-sm font-semibold text-ink">
            Browse sample itineraries
          </Link>
        </div>
      </article>
    </>
  );
}
