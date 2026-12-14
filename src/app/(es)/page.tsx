import { languages } from "@/lib/i18n";
import type { Metadata } from "next";
import HomeView from "./HomeView";

export const metadata: Metadata = {
	title: "Inicio | Gustavo Canales - Desarrollador Full Stack",
	description:
		"Bienvenido al portafolio de Gustavo Canales. Desarrollador Full Stack con experiencia en React, Next.js y TypeScript. Explore mis proyectos y servicios.",
	openGraph: {
		title: "Gustavo Canales - Desarrollador Full Stack",
		description:
			"Portafolio profesional con proyectos en React, Next.js y tecnologías web modernas",
		url: "https://gcanales.is-a.dev",
		type: "website",
	},
	alternates: {
    languages: languages("home"),
		canonical: "https://gcanales.is-a.dev/",
	},
};

export default function Home() {
	return <HomeView locale="es" />;
}
