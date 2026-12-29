import type { MetadataRoute } from "next";
import { getActivities, getDestinations, getHotels } from "@/lib/travel";
import { getFlightRoutes } from "@/lib/flights";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/plan", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/destinations", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/activities", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/hotels", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/car-rental", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/flights", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/things-to-do", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const [destRes, actRes, hotelRes, flightRes] = await Promise.allSettled([
    getDestinations(),
    getActivities(),
    getHotels(),
    getFlightRoutes(),
  ]);

  const destinations = destRes.status === "fulfilled" ? destRes.value : [];
  const activities = actRes.status === "fulfilled" ? actRes.value : [];
  const hotels = hotelRes.status === "fulfilled" ? hotelRes.value : [];
  const flights = flightRes.status === "fulfilled" ? flightRes.value.routes : [];

  const entries: MetadataRoute.Sitemap = staticPaths.map((item) => ({
    url: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  for (const d of destinations) {
    if (d.slug) {
      entries.push({
        url: `${SITE_URL}/destinations/${encodeURIComponent(d.slug)}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  for (const a of activities) {
    if (a.slug) {
      entries.push({
        url: `${SITE_URL}/activities/${encodeURIComponent(a.slug)}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const h of hotels) {
    if (h.slug) {
      entries.push({
        url: `${SITE_URL}/hotels/${encodeURIComponent(h.slug)}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const f of flights) {
    if (f.slug) {
      entries.push({
        url: `${SITE_URL}/flights/${encodeURIComponent(f.slug)}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
