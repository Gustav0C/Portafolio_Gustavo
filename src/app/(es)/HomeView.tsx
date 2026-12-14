import Image from "next/image";
import Link from "next/link";
import { routes, type Locale } from "@/lib/i18n";
import FeaturedProjects from "@/components/FeaturedProjects";
import PortraitArtwork from "./PortraitArtwork";
import styles from "./page.module.css";

const cv = "https://docs.google.com/document/d/17FiS9MjySj_zKfzYZkmDGGrRdjSF2Ep8";
const services = (en: boolean) => [
	{
		title: en ? "Web and mobile development" : "Desarrollo web y móvil",
		description: en ? "I design and build applications from the first working version through production." : "Diseño y desarrollo aplicaciones, desde la primera versión funcional hasta producción.",
		tools: "React · Next.js · TypeScript",
	},
	{
		title: en ? "AI automation" : "Automatización con IA",
		description: en ? "I connect agents, data and APIs to streamline repetitive work for teams." : "Conecto agentes, datos y APIs para automatizar tareas repetitivas de un equipo.",
		tools: en ? "Agents · RAG · APIs" : "Agentes · RAG · APIs",
	},
	{
		title: en ? "Code reviews and refactoring" : "Auditoría y refactorización",
		description: en ? "I review prototypes and existing applications to make them easier to test and maintain." : "Reviso prototipos y aplicaciones existentes para que sean más fáciles de probar y mantener.",
		tools: en ? "Strict typing · Testing" : "Tipado estricto · Pruebas",
	},
];

export default function HomeView({ locale }: { locale: Locale }) {
	const en = locale === "en";
	return (
		<div className={styles.paper}>
			<div className={styles.masthead} aria-hidden="true">
				<span>{en ? "Independent portfolio" : "Portafolio independiente"}</span>
				<span>{en ? "Ica, Peru" : "Ica, Perú"}</span>
			</div>

			<section className={styles.hero} aria-labelledby="hero-title">
				<div className={styles.intro}>
					<p className={styles.eyebrow}>{en ? "Full-stack development · AI integration" : "Desarrollo full stack · Integración de IA"}</p>
					<h1 id="hero-title" className={styles.title}>
						Gustavo <em>Canales</em><span className={styles.asterisk} aria-hidden="true">✳</span>
					</h1>
					<p className={styles.pitch}>
						{en ? "I build web and mobile apps and integrate AI to automate tasks and connect systems." : "Construyo aplicaciones web y móviles e integro IA para automatizar tareas y conectar sistemas."}
					</p>
					<div className={styles.actions}>
						<Link href={routes.projects[locale]} className={styles.primary}>
							{en ? "View projects" : "Ver proyectos"} <span aria-hidden="true">↗</span>
						</Link>
						<Link href={routes.contact[locale]} className={styles.textLink}>{en ? "Get in touch" : "Contactar"}</Link>
					</div>
				</div>

				<figure className={styles.plate}>
					<PortraitArtwork>
						<div className={styles.portrait}>
							<Image
								src="/home-portrait-cutout.webp"
								alt={en ? "Portrait of Gustavo Canales" : "Retrato de Gustavo Canales"}
								width={730}
								height={860}
								preload
								unoptimized
							/>
						</div>
					</PortraitArtwork>
					<figcaption className={styles.caption}>
						<span>{en ? "Ica, Peru" : "Ica, Perú"}</span>
						<span>{en ? "Available for projects" : "Disponible para proyectos"}</span>
					</figcaption>
				</figure>
			</section>

			<FeaturedProjects locale={locale} />

			<section className={styles.section} aria-labelledby="services-heading">
				<p className={styles.eyebrow}>{en ? "02 / Services" : "02 / Servicios"}</p>
				<h2 id="services-heading" className={styles.sectionTitle}>{en ? "How I can help" : "Cómo puedo ayudarte"}</h2>
				<ol className={styles.services}>
					{services(en).map(({ title, description, tools }, index) => (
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
					<p className={styles.eyebrow}>{en ? "03 / Contact" : "03 / Contacto"}</p>
					<h2 id="contact-heading" className={styles.sectionTitle}>{en ? "Let’s talk." : "Hablemos."}</h2>
					<p className={styles.pitch}>{en ? "Have a project in mind? Tell me what you want to build." : "¿Tenés un proyecto en mente? Contame qué necesitás construir."}</p>
				</div>
				<div className={styles.contactActions}>
					<a href="mailto:gcanales58@gmail.com" className={styles.textLink}>gcanales58@gmail.com</a>
					<a href={`${cv}/edit?usp=sharing`} target="_blank" rel="noreferrer" className={styles.textLink}>
						{en ? "View résumé" : "Ver currículum"} <span aria-hidden="true">↗</span>
					</a>
					<a href={`${cv}/export?format=pdf`} className={styles.textLink}>{en ? "Download PDF" : "Descargar PDF"}</a>
				</div>
			</section>
		</div>
	);
}
