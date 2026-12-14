import { languages, routes, type Locale } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import Gallery, { type Screen } from "./Gallery";
import styles from "./case.module.css";

type Product = "Mikui" | "Qilqa";

export function caseMetadata(name: Product, description: string): Metadata {
	const url = `https://gcanales.is-a.dev/proyectos/${name.toLowerCase()}`;
	const title = `${name} · Caso de estudio | Gustavo Canales`;
	return { title, description, alternates: { canonical: url, languages: languages(name === "Mikui" ? "mikui" : "qilqa") },
		openGraph: { title, description, url, type: "article" },
		twitter: { title, description, card: "summary" } };
}

type Props = {
	locale?: Locale;
	name: Product;
	summary: string;
	stack: string;
	problem: string;
	screens: Screen[];
	decisions: [string, string][];
};

export default function CaseStudy({ locale = "es", name, summary, stack, problem, screens, decisions }: Props) {
	const en = locale === "en";
	const mobile = name === "Mikui";
	const next = mobile ? "Qilqa" : "Mikui";
	return (
		<article className={`${styles.study} ${mobile ? styles.mikui : styles.qilqa}`}>
			<header className={styles.row}>
				<Link href={routes.projects[locale]}>← {en ? "Back to projects" : "Volver a proyectos"}</Link>
				<span>{en ? "Case study" : "Caso"} {mobile ? (en ? "01 / Mobile app" : "01 / App móvil") : (en ? "02 / Web SaaS" : "02 / SaaS web")}</span>
			</header>
			<div className={styles.title}>
				<h1>{name}</h1>
				<p>{summary}</p>
			</div>
			<section className={styles.story}>
				<Gallery locale={locale} name={name} problem={problem} screens={screens} />
			</section>
			<section className={styles.engineering}>
				<h2>{en ? "Engineering decisions" : "Decisiones técnicas"}</h2>
				<p className={styles.stack}>{stack}</p>
				<div className={styles.decisions}>
					{decisions.map(([heading, body]) => (
						<div key={heading}><h3>{heading}</h3><p>{body}</p></div>
					))}
				</div>
			</section>
			<footer className={styles.row}>
				<span>{en ? "Next case study" : "Siguiente caso"}</span>
				<Link href={routes[mobile ? "qilqa" : "mikui"][locale]}>{next} →</Link>
			</footer>
		</article>
	);
}
