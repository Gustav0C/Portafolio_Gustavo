import type { Metadata } from "next";

export type Locale = "es" | "en";
export const routes = {
	home: { es: "/", en: "/en" },
	profile: { es: "/perfil", en: "/en/profile" },
	projects: { es: "/proyectos", en: "/en/projects" },
	contact: { es: "/contacto", en: "/en/contact" },
	mikui: { es: "/proyectos/mikui", en: "/en/projects/mikui" },
	qilqa: { es: "/proyectos/qilqa", en: "/en/projects/qilqa" },
} as const;
export type Route = keyof typeof routes;

const labels = {
	home: { es: "Inicio", en: "Home" }, profile: { es: "Perfil", en: "Profile" },
	projects: { es: "Proyectos", en: "Projects" }, contact: { es: "Contacto", en: "Contact" },
};

export function navigation(locale: Locale) {
	return (Object.keys(labels) as (keyof typeof labels)[]).map((key, i) => ({
		href: routes[key][locale], label: labels[key][locale], index: `0${i + 1}`,
	}));
}

export function activeRoute(path: string, href: string, locale: Locale) {
	return path === href || (href === routes.projects[locale] && path.startsWith(`${href}/`));
}

export const base = (process.env.NEXT_PUBLIC_BASE_URL || "https://gcanales.is-a.dev").replace(/\/$/, "");
export function languages(route: Route) {
	const { es, en } = routes[route];
	return { es: base + es, en: base + en, "x-default": base + es };
}

export function pageMetadata(route: Route, locale: Locale, title: string, description: string): Metadata {
	const urls = languages(route);
	return {
		title, description,
		alternates: { canonical: urls[locale], languages: urls },
		openGraph: { title, description, siteName: "Gustavo Canales", url: urls[locale],
			locale: locale === "es" ? "es_PE" : "en_US",
			type: route === "profile" ? "profile" : route === "mikui" || route === "qilqa" ? "article" : "website" },
		twitter: { title, description, card: "summary" },
	};
}
