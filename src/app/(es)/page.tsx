import { languages } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FeaturedProjects from "@/components/FeaturedProjects";
import PortraitArtwork from "./PortraitArtwork";
import styles from "./page.module.css";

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

const cv = "https://docs.google.com/document/d/17FiS9MjySj_zKfzYZkmDGGrRdjSF2Ep8";
const services = [
	{
		title: "Desarrollo web y móvil",
		description: "Diseño y desarrollo aplicaciones, desde la primera versión funcional hasta producción.",
		tools: "React · Next.js · TypeScript",
	},
	{
		title: "Automatización con IA",
		description: "Conecto agentes, datos y APIs para automatizar tareas repetitivas de un equipo.",
		tools: "Agentes · RAG · APIs",
	},
	{
		title: "Auditoría y refactorización",
		description: "Reviso prototipos y aplicaciones existentes para que sean más fáciles de probar y mantener.",
		tools: "Tipado estricto · Pruebas",
	},
];

export default function Home() {
	return (
		<div className={styles.paper}>
			<div className={styles.masthead} aria-hidden="true">
				<span>Portafolio independiente</span>
				<span>Ica, Perú</span>
			</div>

			<section className={styles.hero} aria-labelledby="hero-title">
				<div className={styles.intro}>
					<p className={styles.eyebrow}>Desarrollo full stack · Integración de IA</p>
					<h1 id="hero-title" className={styles.title}>
						Gustavo <em>Canales</em><span className={styles.asterisk} aria-hidden="true">✳</span>
					</h1>
					<p className={styles.pitch}>
						Construyo aplicaciones web y móviles e integro IA para automatizar tareas y conectar sistemas.
					</p>
					<div className={styles.actions}>
						<Link href="/proyectos" className={styles.primary}>
							Ver proyectos <span aria-hidden="true">↗</span>
						</Link>
						<Link href="/contacto" className={styles.textLink}>Contactar</Link>
					</div>
				</div>

				<figure className={styles.plate}>
					<PortraitArtwork>
						<div className={styles.portrait}>
							<Image
								src="/home-portrait-cutout.webp"
								alt="Retrato de Gustavo Canales"
								width={730}
								height={860}
								preload
								unoptimized
							/>
						</div>
					</PortraitArtwork>
					<figcaption className={styles.caption}>
						<span>Ica, Perú</span>
						<span>Disponible para proyectos</span>
					</figcaption>
				</figure>
			</section>

			<FeaturedProjects />

			<section className={styles.section} aria-labelledby="services-heading">
				<p className={styles.eyebrow}>02 / Servicios</p>
				<h2 id="services-heading" className={styles.sectionTitle}>Cómo puedo ayudarte</h2>
				<ol className={styles.services}>
					{services.map(({ title, description, tools }, index) => (
						<li key={title} className={styles.service}>
							<span className={styles.eyebrow} aria-hidden="true">0{index + 1}</span>
							<h3>{title}</h3>
							<p>{description}</p>
							<span className={styles.tools}>{tools}</span>
						</li>
					))}
				</ol>
			</section>

			<section className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-heading">
				<div>
					<p className={styles.eyebrow}>03 / Contacto</p>
					<h2 id="contact-heading" className={styles.sectionTitle}>Hablemos.</h2>
					<p className={styles.pitch}>¿Tenés un proyecto en mente? Contame qué necesitás construir.</p>
				</div>
				<div className={styles.contactActions}>
					<a href="mailto:gcanales58@gmail.com" className={styles.textLink}>gcanales58@gmail.com</a>
					<a href={`${cv}/edit?usp=sharing`} target="_blank" rel="noreferrer" className={styles.textLink}>
						Ver currículum <span aria-hidden="true">↗</span>
					</a>
					<a href={`${cv}/export?format=pdf`} className={styles.textLink}>Descargar PDF</a>
				</div>
			</section>
		</div>
	);
}
