import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { MyTrips } from "@/components/pages/MyTrips";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "My trips", robots: { index: false, follow: false } };

export default function MyTripsPage() {
  return (
    <>
      <PageIntro eyebrow={<T k="my.eyebrow" />} title={<T k="my.title" />}><T k="my.intro" /></PageIntro>
      <MyTrips />
    </>
  );
}
