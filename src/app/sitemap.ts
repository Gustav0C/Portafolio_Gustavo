import type { MetadataRoute } from "next";
import { routes, languages, type Route } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	return (Object.keys(routes) as Route[]).flatMap(route => {
		const urls = languages(route);
		return [urls.es, urls.en].map(url => ({
			url, lastModified, alternates: { languages: urls },
			changeFrequency: route === "home" ? "daily" as const : route === "projects" ? "weekly" as const : "monthly" as const,
			priority: route === "home" ? 1 : route === "contact" ? 0.7 : 0.8,
		}));
	});
}
