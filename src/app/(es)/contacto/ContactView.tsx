"use client";

import { useState } from "react";
import { routes, type Locale } from "@/lib/i18n";
import Link from "next/link";
import styles from "./page.module.css";

const messages = new Map([
	["El nombre es requerido", "Name is required"],
	["El email es requerido", "Email is required"],
	["Email inválido", "Enter a valid email address"],
	["El mensaje es requerido", "Message is required"],
	["El mensaje debe tener al menos 10 caracteres", "Message must be at least 10 characters long"],
	["El nombre debe tener al menos 2 caracteres", "Name must be at least 2 characters long"],
	["El nombre es demasiado largo", "Name is too long"],
	["El email es demasiado largo", "Email is too long"],
	["El mensaje es demasiado largo (máximo 5000 caracteres)", "Message must be at most 5,000 characters long"],
	["El formulario se envió demasiado rápido. Espera unos segundos.", "Please wait a few seconds before sending the form."],
	["Demasiados intentos. Intenta de nuevo en un minuto.", "Too many attempts. Try again in a minute."],
	["Error de conexión. Verificá tu internet e intentá de nuevo.", "Connection error. Check your connection and try again."],
]);

function messageFor(error: string, locale: Locale) {
	if (locale === "es") return error;
	const fallback = "Could not send your message. Please try again.";
	return messages.get(error) ?? error.split(". ").map(part => messages.get(part) ?? fallback).join(". ");
}

export default function ContactView({ locale }: { locale: Locale }) {
	const en = locale === "en";
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
		website: "",
	});
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [submitted, setSubmitted] = useState(false);
	const [sending, setSending] = useState(false);
	const [serverError, setServerError] = useState<string | null>(null);

	// Guardamos el timestamp de carga para el anti-spam timing check
	const [loadTimestamp] = useState(() => Date.now());

	const activeErrorCount = Object.values(errors).filter(Boolean).length;
	const nameErrorId = errors.name ? "contact-name-error" : undefined;
	const emailErrorId = errors.email ? "contact-email-error" : undefined;
	const messageErrorId = errors.message ? "contact-message-error" : undefined;

	const validateEmail = (email: string) => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(email);
	};

	const validate = () => {
		const newErrors: Record<string, string> = {};

		if (!formData.name.trim()) {
			newErrors.name = messageFor("El nombre es requerido", locale);
		}

		if (!formData.email.trim()) {
			newErrors.email = messageFor("El email es requerido", locale);
		} else if (!validateEmail(formData.email)) {
			newErrors.email = messageFor("Email inválido", locale);
		}

		if (!formData.message.trim()) {
			newErrors.message = messageFor("El mensaje es requerido", locale);
		} else if (formData.message.trim().length < 10) {
			newErrors.message = messageFor("El mensaje debe tener al menos 10 caracteres", locale);
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setServerError(null);

		if (!validate()) return;

		setSending(true);

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...formData,
					loadTimestamp,
				}),
			});

			const data = await res.json();

			if (!res.ok) {
				setServerError(messageFor(typeof data.error === "string" && data.error ? data.error : "Error al enviar el mensaje.", locale));
				setSending(false);
				return;
			}

			setSubmitted(true);
			setFormData({ name: "", email: "", message: "", website: "" });
		} catch {
			setServerError(messageFor("Error de conexión. Verificá tu internet e intentá de nuevo.", locale));
		} finally {
			setSending(false);
		}
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		if (errors[name]) {
			setErrors((prev) => {
				const next = { ...prev };
				delete next[name];
				return next;
			});
		}
	};

	if (submitted) {
		return (
			<div className={styles.contacto}>
				<header>
					<div className={styles.masthead}>
						<span>{en ? "04 / Contact" : "04 / Contacto"}</span>
						<span>{en ? "Correspondence" : "Correspondencia"}</span>
					</div>
					<h1 className={styles.title}>{en ? "Contact" : "Contacto"}</h1>
				</header>

				<div className={styles.success} role="status" aria-live="polite">
					<h2 className={styles.sectionTitle}>{en ? "Message sent!" : "¡Mensaje enviado!"}</h2>
					<p className={styles.successText}>
						{en ? "Thanks for getting in touch. I’ll reply soon." : "Gracias por contactarme. Te responderé pronto."}
					</p>
					<div className={styles.successFooter}>
						<button
							onClick={() => {
								setSubmitted(false);
								setServerError(null);
								setErrors({});
							}}
							className={styles.btn}
						>
							{en ? "Send another message" : "Enviar otro mensaje"}
						</button>
						<Link href={routes.projects[locale]} className={styles.btnSecondary}>
							{en ? "View projects →" : "Ver Proyectos →"}
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className={styles.contacto}>
			<header>
				<div className={styles.masthead}>
					<span>{en ? "04 / Contact" : "04 / Contacto"}</span>
					<span>{en ? "Correspondence" : "Correspondencia"}</span>
				</div>
				<h1 className={styles.title}>{en ? "Contact" : "Contacto"}</h1>
				<p className={styles.subtitle}>
					{en ? "Have a project in mind or a question? Tell me what you need." : "¿Tenés un proyecto en mente o querés hacerme una consulta? Contame qué necesitás."}
				</p>
			</header>

			<p className={styles.srOnly} aria-live="polite" aria-atomic="true">
				{activeErrorCount > 0
					? en ? `The form has ${activeErrorCount} error${activeErrorCount > 1 ? "s" : ""}.`
					: `El formulario tiene ${activeErrorCount} error${activeErrorCount > 1 ? "es" : ""}.`
					: ""}
			</p>

			<div className={styles.grid}>
				<aside className={styles.info} aria-label={en ? "Direct contact information" : "Información de contacto directo"}>
					<h2 className={styles.sectionTitle}>{en ? "Direct contact" : "Canales directos"}</h2>
					<dl className={styles.channels}>
						<div className={styles.channel}>
							<dt className={styles.label}>{en ? "Direct email" : "Email directo"}</dt>
							<dd>
								<a href="mailto:gcanales58@gmail.com" className={styles.channelLink}>
									gcanales58@gmail.com
								</a>
							</dd>
						</div>
						<div className={styles.channel}>
							<dt className={styles.label}>{en ? "Location" : "Ubicación"}</dt>
							<dd>{en ? "Ica, Peru (GMT-5) · Remote" : "Ica, Perú (GMT-5) · Remoto"}</dd>
						</div>
						<div className={styles.channel}>
							<dt className={styles.label}>{en ? "Response time" : "Tiempo de respuesta"}</dt>
							<dd>{en ? "Within 24 hours" : "Menos de 24 horas"}</dd>
						</div>
					</dl>
					<div className={styles.profiles}>
						<p className={styles.label}>{en ? "Professional profiles" : "Perfiles profesionales"}</p>
						<ul className={styles.profileList}>
							<li>
								<a
									href="https://github.com/Gustav0C"
									target="_blank"
									rel="noopener noreferrer"
								>
									GitHub <span aria-hidden="true">↗</span>
								</a>
							</li>
							<li>
								<a
									href="https://www.linkedin.com/in/gscp/"
									target="_blank"
									rel="noopener noreferrer"
								>
									LinkedIn <span aria-hidden="true">↗</span>
								</a>
							</li>
						</ul>
					</div>
				</aside>

				<form
					className={styles.form}
					aria-labelledby="contact-form-title"
					onSubmit={handleSubmit}
					noValidate
				>
					<h2 id="contact-form-title" className={styles.sectionTitle}>{en ? "Write to me" : "Escribime"}</h2>
				{/* Honeypot: invisible para humanos, los bots lo completan */}
				<div className={styles.honeypot} aria-hidden="true">
					<label htmlFor="website">{en ? "Leave empty" : "No llenar"}</label>
					<input
						id="website"
						name="website"
						type="text"
						tabIndex={-1}
						autoComplete="off"
						value={formData.website || ""}
						onChange={(e) =>
							setFormData((prev) => ({ ...prev, website: e.target.value }))
						}
					/>
				</div>

				{serverError && (
					<div className={styles.serverError} role="alert">
						{serverError}
					</div>
				)}

				<div className={styles.formGroup}>
					<label htmlFor="name" className={styles.label}>
						{en ? "Name" : "Nombre"}
					</label>
					<input
						id="name"
						name="name"
						type="text"
						className={styles.input}
						placeholder={en ? "Your full name or company" : "Tu nombre completo o empresa"}
						value={formData.name}
						onChange={handleChange}
						aria-invalid={Boolean(errors.name)}
						aria-describedby={nameErrorId}
					/>
					{errors.name && (
						<p id="contact-name-error" className={styles.error} role="alert">
							{errors.name}
						</p>
					)}
				</div>

				<div className={styles.formGroup}>
					<label htmlFor="email" className={styles.label}>
						Email
					</label>
					<input
						id="email"
						name="email"
						type="email"
						className={styles.input}
						placeholder={en ? "you@example.com" : "tu@email.com"}
						value={formData.email}
						onChange={handleChange}
						aria-invalid={Boolean(errors.email)}
						aria-describedby={emailErrorId}
					/>
					{errors.email && (
						<p id="contact-email-error" className={styles.error} role="alert">
							{errors.email}
						</p>
					)}
				</div>

				<div className={styles.formGroup}>
					<div className={styles.labelRow}>
						<label htmlFor="message" className={styles.label}>
							{en ? "Message" : "Mensaje"}
						</label>
						<span className={styles.charCount}>
							{formData.message.trim().length} {en ? "characters (min. 10)" : "caracteres (mín. 10)"}
						</span>
					</div>
					<textarea
						id="message"
						name="message"
						className={styles.textarea}
						placeholder={en ? "Tell me about your project, job opening or technical question…" : "Describí los requerimientos de tu proyecto, vacante o consulta técnica..."}
						value={formData.message}
						onChange={handleChange}
						aria-invalid={Boolean(errors.message)}
						aria-describedby={messageErrorId}
					/>
					{errors.message && (
						<p id="contact-message-error" className={styles.error} role="alert">
							{errors.message}
						</p>
					)}
				</div>

				<div className={styles.submitRow}>
					<button type="submit" className={styles.btn} disabled={sending}>
						{sending ? (en ? "Sending..." : "Enviando...") : (en ? "Send message" : "Enviar Mensaje")}
					</button>
					</div>
				</form>
			</div>
		</div>
	);
}
