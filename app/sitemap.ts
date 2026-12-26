import type { MetadataRoute } from "next";
import { getAllCountries, getAllEvents, getAllTags } from "@/lib/events";

const baseUrl = "https://oss-events.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/categories", "/contribute", "/countries", "/events"].map(
    (route) => ({ url: `${baseUrl}${route}` }),
  );
  const events = getAllEvents().map((event) => ({
    url: `${baseUrl}/events/${event.id}`,
    lastModified: event.lastUpdated,
  }));
  const countries = getAllCountries().map((country) => ({
    url: `${baseUrl}/countries/${encodeURIComponent(country)}`,
  }));
  const tags = getAllTags().map((tag) => ({
    url: `${baseUrl}/categories/${encodeURIComponent(tag)}`,
  }));

  return [...staticRoutes, ...events, ...countries, ...tags];
}
