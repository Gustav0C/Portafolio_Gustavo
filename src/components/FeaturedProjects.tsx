"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { projectDescription } from "@/features/projects/locale";
import CaseLink from "./CaseLink";
import Image from "next/image";
import type { Project } from "@/features/projects/types";
import { fetchProjects } from "@/features/projects/api";
import MikuiShowcase, { MIKUI_ID } from "./MikuiShowcase";
import QilqaShowcase, { QILQA_ID } from "./QilqaShowcase";
import styles from "./FeaturedProjects.module.css";

function projectFormat(project: Project) {
	if (project.projectType) return project.projectType;
	if (project.technologies.some((tech) => /react native|flutter|android|ios|swift|kotlin|mobile|expo/i.test(tech))) {
		return "mobile";
	}
	if (project.technologies.some((tech) => /api|fastapi|backend|system|mcp|grpc|cli|terminal/i.test(tech))) {
		return "system";
	}
	return "web";
}

const englishFormats = { mobile: "Mobile app", system: "System / API", web: "Web app" };
const formatLabels = { mobile: "Aplicación móvil", system: "Sistema / API", web: "Aplicación web" };

export default function FeaturedProjects({ locale = "es" }: { locale?: "es" | "en" }) {
	const en = locale === "en";
	const [projects, setProjects] = useState<Project[] | null>(null);

	useEffect(() => {
		fetchProjects()
			.then((data) => setProjects(data.projects))
			.catch(() => setProjects([]));
	}, []);

	const hasExplicitMainProjects = projects?.some(
		(p) => p.isPrivate || p.category === "commercial" || !p.githubUrl,
	);
	const displayedProjects = projects?.filter((p) =>
		hasExplicitMainProjects
			? p.isPrivate || p.category === "commercial" || !p.githubUrl
			: p.category !== "opensource",
	);

	return (
		<section className={styles.section} aria-labelledby="featured-projects-heading">
			<header className={styles.header}>
				<p className={styles.kicker}>{en ? "01 / Featured projects" : "01 / Proyectos destacados"}</p>
				<h2 id="featured-projects-heading" className={styles.sectionTitle}>
					{en ? "Production software" : "Software en producción"} <em>{en ? "& case studies" : "& casos de estudio"}</em>
				</h2>
			</header>

			{!displayedProjects ? (
				<p className={styles.state} role="status">{en ? "Loading projects…" : "Cargando proyectos…"}</p>
			) : displayedProjects.length === 0 ? (
				<p className={styles.state}>{en ? "No featured projects yet." : "No hay proyectos destacados aún."}</p>
			) : (
				<>
					{displayedProjects.map((project, index) => {
						const format = projectFormat(project);
						const hasPublicRepo = project.githubUrl && !project.isPrivate;

						return (
							<article key={project.id} className={`${styles.project} ${project.image ? styles.illustrated : ""}`}>
								<div className={styles.story}>
									<p className={styles.kicker}>
										{String(index + 1).padStart(2, "0")} / {en ? englishFormats[format] : formatLabels[format]}
									</p>
									<h3 className={styles.projectTitle}>{project.title}</h3>
									<p className={styles.description}>{projectDescription(project, locale)}</p>
									{project.technologies.length > 0 && (
										<ul className={styles.technologies} aria-label={en ? "Technologies" : "Tecnologías"}>
											{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
										</ul>
									)}
									<div className={styles.links}>
										<CaseLink locale={locale} id={project.id} />
										{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Demo &rarr;</a>}
										{hasPublicRepo && <a href={project.githubUrl} target="_blank" rel="noreferrer">Repo</a>}
										{!project.isPrivate && project.stars > 0 && <span className={styles.kicker}>★ {project.stars}</span>}
										{project.isPrivate && !project.demoUrl && <span className={styles.kicker}>{en ? "Private project" : "Proyecto privado"}</span>}
									</div>
								</div>

								{project.image && project.id === MIKUI_ID ? (
									<MikuiShowcase locale={locale}
										className={styles.showcase}
										src={project.image}
										title={project.title}
										alt={en ? `${project.title} screenshot` : `Captura del proyecto ${project.title}`}
									/>
								) : project.image && project.id === QILQA_ID ? (
									<QilqaShowcase locale={locale}
										className={styles.showcase}
										title={project.title}
										view="dashboard"
										alt={en ? `${project.title} screenshot` : `Captura del proyecto ${project.title}`}
									/>
								) : project.image && (
									<div className={`${styles.plate} ${format === "mobile" ? styles.mobilePlate : ""}`}>
										<div className={styles.capture}>
											<Image
												src={project.image}
												alt={en ? `${project.title} screenshot` : `Captura del proyecto ${project.title}`}
												fill
												sizes={format === "mobile" ? "224px" : "(max-width: 700px) calc(100vw - 2.5rem), (max-width: 1200px) 50vw, 572px"}
											/>
										</div>
									</div>
								)}
							</article>
						);
					})}
					<div className={styles.links}>
						<Link href={locale === "en" ? "/en/projects" : "/proyectos"}>{locale === "en" ? "More projects" : "Ver más proyectos"} &rarr;</Link>
					</div>
				</>
			)}
		</section>
	);
}
