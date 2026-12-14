import Image from "next/image";
import Link from "next/link";
import TechIcon from "@/components/TechIcon";
import { routes, type Locale } from "@/lib/i18n";
import { englishProfile } from "@/data/profile.en";
import { profileData as spanishProfile } from "@/data/profile";
import styles from "./page.module.css";

export default function ProfileView({ locale }: { locale: Locale }) {
	const en = locale === "en";
	const profileData = en ? englishProfile : spanishProfile;
	return (
		<div className={styles.profile}>
			<header className={styles.header}>
				<figure className={styles.portrait}>
					<div className={styles.plate}>
						<div className={styles.avatar}>
							<Image
								src="/home-portrait-cutout.webp"
								alt={`${profileData.name} - ${profileData.role}`}
								width={730}
								height={860}
								preload
								unoptimized
								className={styles.avatarImage}
							/>
						</div>
					</div>
					<figcaption className={styles.caption}>
						<span>{profileData.handle}</span>
						{profileData.statusBadge}
					</figcaption>
				</figure>

				<div>
					<p className={styles.eyebrow}>
						{profileData.status} · {profileData.location}
					</p>
					<h1 className={styles.name}>{profileData.name}</h1>
					<p className={styles.role}>{profileData.role}</p>

					<div className={styles.actions}>
						<Link href={routes.contact[locale]} className={styles.btnPrimary}>
							{en ? "Get in touch" : "Contactar"}
						</Link>
						<Link href={routes.projects[locale]} className={styles.btnSecondary}>
							{en ? "View projects" : "Ver Proyectos"}
						</Link>
					</div>

					{/* Direct Links Bar */}
					<nav className={styles.linksNav} aria-label={en ? "Direct links" : "Enlaces directos"}>
						{profileData.links.map((link) => {
							const isExternal = link.kind === "external" || link.kind === "email";
							return isExternal ? (
								<a
									key={link.id}
									href={link.url}
									className={styles.linkPill}
									target={link.kind === "external" ? "_blank" : undefined}
									rel={link.kind === "external" ? "noopener noreferrer" : undefined}
								>
									<span className={styles.linkPrefix} aria-hidden="true">
										{link.kind === "email" ? "@" : "↗"}
									</span>
									<span className={styles.linkLabel}>{link.label}</span>
									{link.badge && (
										<span className={styles.linkBadge}>{link.badge}</span>
									)}
								</a>
							) : (
								<Link key={link.id} href={link.url} className={styles.linkPill}>
									<span className={styles.linkPrefix} aria-hidden="true">
										/
									</span>
									<span className={styles.linkLabel}>{link.label}</span>
								</Link>
							);
						})}
					</nav>
				</div>
			</header>

			<section className={styles.section} aria-labelledby="bio-heading">
				<div className={styles.sectionHeader}>
					<h2 id="bio-heading" className={styles.sectionTitle}>{en ? "About me" : "Biografía"}</h2>
					<p className={styles.bio}>{profileData.bio}</p>
				</div>
				<section aria-label={en ? "Profile details" : "Telemetría de perfil"}>
					<dl className={styles.telemetryBar}>
						{profileData.telemetry.map((item) => (
							<div key={item.label} className={styles.telemetryItem}>
								<dt className={styles.telemetryLabel}>{item.label}</dt>
								<dd>{item.value}</dd>
							</div>
						))}
					</dl>
				</section>
			</section>

			{/* Engineering Philosophy Section */}
			<section className={styles.section} aria-labelledby="principles-heading">
				<div className={styles.sectionHeader}>
					<span className={styles.sectionTag}>{en ? "01 · Engineering principles" : "01 · Filosofía de ingeniería"}</span>
					<h2 id="principles-heading" className={styles.sectionTitle}>
						{en ? "How I build software" : "Criterio & Filosofía Técnica"}
					</h2>
					<p className={styles.sectionSubtitle}>
						{en ? "The principles that guide my architecture and implementation choices." : "Principios de arquitectura y buenas prácticas que guían cada línea de código que escribo."}
					</p>
				</div>

				<div className={styles.principlesGrid}>
					{profileData.principles.map((principle) => (
						<article key={principle.id} className={styles.principleCard}>
							<div className={styles.principleHeader}>
								<span className={styles.principleIndex}>
									{principle.index}
								</span>
								<h3 className={styles.principleTitle}>{principle.title}</h3>
							</div>
							<p className={styles.principleDesc}>{principle.description}</p>
						</article>
					))}
				</div>
			</section>

			{/* Experience Section */}
			<section className={styles.section} aria-labelledby="experience-heading">
				<div className={styles.sectionHeader}>
					<span className={styles.sectionTag}>{en ? "02 · Career" : "02 · Trayectoria profesional"}</span>
					<h2 id="experience-heading" className={styles.sectionTitle}>
						{en ? "Work experience" : "Experiencia & Trayectoria"}
					</h2>
					<p className={styles.sectionSubtitle}>
						{en ? "Building production software, measuring its impact and improving it over time." : "Construcción de software en producción, optimización continua e impacto medible."}
					</p>
				</div>

				<div className={styles.timeline}>
					{profileData.experience.map((item) => (
						<article key={item.id} className={styles.timelineCard}>
							<div className={styles.timelineMeta}>
								<span className={styles.timelinePeriod}>{item.period}</span>
								<span className={styles.timelineLocation}>{item.location}</span>
							</div>

							<div>
								<div>
									<h3 className={styles.timelineRole}>{item.role}</h3>
									<p className={styles.timelineCompany}>{item.company}</p>
								</div>

								<ul className={styles.highlightsList}>
									{item.highlights.map((highlight, idx) => (
										<li key={idx} className={styles.highlightItem}>
											{highlight}
										</li>
									))}
								</ul>

								<div className={styles.techPills}>
									{item.technologies.map((tech) => (
										<span key={tech} className={styles.techPill}>
											{tech}
										</span>
									))}
								</div>
							</div>
						</article>
					))}
				</div>
			</section>

			{/* Technical Arsenal Section */}
			<section className={styles.section} aria-labelledby="skills-heading">
				<div className={styles.sectionHeader}>
					<span className={styles.sectionTag}>{en ? "03 · Expertise" : "03 · Arsenal técnico & dominio"}</span>
					<h2 id="skills-heading" className={styles.sectionTitle}>
						{en ? "Technical skills" : "Arsenal Técnico"}
					</h2>
					<p className={styles.sectionSubtitle}>
						{en ? "The tools, frameworks and libraries I use for frontend, backend and AI projects." : "Herramientas, frameworks y librerías que domino para frontend, backend e inteligencia artificial."}
					</p>
				</div>

				<div className={styles.skillsGrid}>
					{profileData.skills.map((category) => (
						<article key={category.id} className={styles.skillCategoryCard}>
							<div>
								<div className={styles.categoryTitleGroup}>
									<span className={styles.categoryIndex}>
										{category.index}
									</span>
									<h3 className={styles.categoryTitle}>{category.title}</h3>
								</div>
								<p className={styles.categoryDesc}>{category.description}</p>
							</div>

							<ul className={styles.skillsList}>
								{category.skills.map((skill) => (
									<li key={skill.name} className={styles.skillItem}>
										<TechIcon
											name={skill.icon}
											variant="grayscale"
											className={styles.skillIcon}
											aria-hidden="true"
										/>
										<span className={styles.skillName}>{skill.name}</span>
									</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</section>

			{/* Education Section */}
			<section className={styles.section} aria-labelledby="education-heading">
				<div className={styles.sectionHeader}>
					<span className={styles.sectionTag}>{en ? "04 · Learning" : "04 · Formación & aprendizaje"}</span>
					<h2 id="education-heading" className={styles.sectionTitle}>
						{en ? "Education and training" : "Educación & Formación"}
					</h2>
					<p className={styles.sectionSubtitle}>
						{en ? "Formal study complemented by independent research." : "Bases académicas sólidas complementadas con investigación autodidacta continua."}
					</p>
				</div>

				<div className={styles.educationGrid}>
					{profileData.education.map((item) => (
						<article key={item.id} className={styles.educationCard}>
							<div className={styles.educationMeta}>
								<span className={styles.educationPeriod}>{item.period}</span>
							</div>
							<div>
								<h3 className={styles.educationTitle}>{item.title}</h3>
								<p className={styles.educationInstitution}>{item.institution}</p>
								<p className={styles.educationDesc}>{item.description}</p>
							</div>
						</article>
					))}
				</div>
			</section>

			{/* Contact and availability */}
			<section className={styles.dispatchSection} aria-labelledby="dispatch-heading">
				<div className={styles.dispatchCard}>
					<div className={styles.dispatchHeader}>
						<span className={styles.sectionTag}>{en ? "Get in touch" : "Contacto directo"}</span>
						<span>{en ? "ICA, PERU · REMOTE" : "ICA, PERÚ · REMOTO"}</span>
					</div>

					<div className={styles.dispatchBody}>
						<h2 id="dispatch-heading" className={styles.dispatchTitle}>
							{en ? "What would you like to build?" : "¿Listo para construir software de alto impacto?"}
						</h2>
						<p className={styles.dispatchText}>
							{en ? "I’m available for engineering roles, consulting and challenging projects. Let’s talk about your requirements, architecture and how I can help your team." : "Disponible para roles de ingeniería, consultorías y proyectos desafiantes. Hablemos de requerimientos, arquitectura y cómo puedo sumar valor a tu equipo."}
						</p>

						<div className={styles.dispatchLines}>
							<div className={styles.dispatchLine}>
								<span className={styles.lineLabel}>{en ? "Email:" : "Email directo:"}</span>
								<a href="mailto:gcanales58@gmail.com" className={styles.lineLink}>
									gcanales58@gmail.com
								</a>
							</div>
							<div className={styles.dispatchLine}>
								<span className={styles.lineLabel}>{en ? "Availability:" : "Disponibilidad:"}</span>
								<span className={styles.lineValue}>{en ? "Available now for new projects" : "Inmediata para nuevos proyectos"}</span>
							</div>
							<div className={styles.dispatchLine}>
								<span className={styles.lineLabel}>{en ? "Response time:" : "Tiempo de respuesta:"}</span>
								<span className={styles.lineValue}>{en ? "Within 24 hours" : "Menos de 24 horas"}</span>
							</div>
						</div>

						<Link href={routes.contact[locale]} className={styles.btnPrimary}>
							{en ? "Contact form →" : "Ir al Formulario de Contacto →"}
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}
