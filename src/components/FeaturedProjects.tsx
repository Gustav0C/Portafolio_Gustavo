"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

const formatLabels = { mobile: "Aplicación móvil", system: "Sistema / API", web: "Aplicación web" };

export default function FeaturedProjects({ locale = "es" }: { locale?: "es" | "en" }) {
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
				<p className={styles.kicker}>01 / Proyectos destacados</p>
				<h2 id="featured-projects-heading" className={styles.sectionTitle}>
					Software en producción <em>&amp; casos de estudio</em>
				</h2>
			</header>

			{!displayedProjects ? (
				<p className={styles.state} role="status">Cargando proyectos…</p>
			) : displayedProjects.length === 0 ? (
				<p className={styles.state}>No hay proyectos destacados aún.</p>
			) : (
				<>
					{displayedProjects.map((project, index) => {
						const format = projectFormat(project);
						const hasPublicRepo = project.githubUrl && !project.isPrivate;

						return (
							<article key={project.id} className={`${styles.project} ${project.image ? styles.illustrated : ""}`}>
								<div className={styles.story}>
									<p className={styles.kicker}>
										{String(index + 1).padStart(2, "0")} / {formatLabels[format]}
									</p>
									<h3 className={styles.projectTitle}>{project.title}</h3>
									<p className={styles.description}>{project.description}</p>
									{project.technologies.length > 0 && (
										<ul className={styles.technologies} aria-label="Tecnologías">
											{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
										</ul>
									)}
									<div className={styles.links}>
										<CaseLink id={project.id} />
										{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Demo &rarr;</a>}
										{hasPublicRepo && <a href={project.githubUrl} target="_blank" rel="noreferrer">Repo</a>}
										{!project.isPrivate && project.stars > 0 && <span className={styles.kicker}>★ {project.stars}</span>}
										{project.isPrivate && !project.demoUrl && <span className={styles.kicker}>Proyecto privado</span>}
									</div>
								</div>

								{project.image && project.id === MIKUI_ID ? (
									<MikuiShowcase
										className={styles.showcase}
										src={project.image}
										title={project.title}
										alt={`Captura del proyecto ${project.title}`}
									/>
								) : project.image && project.id === QILQA_ID ? (
									<QilqaShowcase
										className={styles.showcase}
										title={project.title}
										view="dashboard"
										alt={`Captura del proyecto ${project.title}`}
									/>
								) : project.image && (
									<div className={`${styles.plate} ${format === "mobile" ? styles.mobilePlate : ""}`}>
										<div className={styles.capture}>
											<Image
												src={project.image}
												alt={`Captura del proyecto ${project.title}`}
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
