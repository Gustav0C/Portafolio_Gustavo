"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function Contacto() {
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
			newErrors.name = "El nombre es requerido";
		}

		if (!formData.email.trim()) {
			newErrors.email = "El email es requerido";
		} else if (!validateEmail(formData.email)) {
			newErrors.email = "Email inválido";
		}

		if (!formData.message.trim()) {
			newErrors.message = "El mensaje es requerido";
		} else if (formData.message.trim().length < 10) {
			newErrors.message = "El mensaje debe tener al menos 10 caracteres";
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
				setServerError(data.error || "Error al enviar el mensaje.");
				setSending(false);
				return;
			}

			setSubmitted(true);
			setFormData({ name: "", email: "", message: "", website: "" });
		} catch {
			setServerError("Error de conexión. Verificá tu internet e intentá de nuevo.");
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
						<span>04 / Contacto</span>
						<span>Correspondencia</span>
					</div>
					<h1 className={styles.title}>Contacto</h1>
				</header>

				<div className={styles.success} role="status" aria-live="polite">
					<h2 className={styles.sectionTitle}>¡Mensaje enviado!</h2>
					<p className={styles.successText}>
						Gracias por contactarme. Te responderé pronto.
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
							Enviar otro mensaje
						</button>
						<Link href="/proyectos" className={styles.btnSecondary}>
							Ver Proyectos &rarr;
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
					<span>04 / Contacto</span>
					<span>Correspondencia</span>
				</div>
				<h1 className={styles.title}>Contacto</h1>
				<p className={styles.subtitle}>
					¿Tenés un proyecto en mente o querés hacerme una consulta? Contame qué necesitás.
				</p>
			</header>

			<p className={styles.srOnly} aria-live="polite" aria-atomic="true">
				{activeErrorCount > 0
					? `El formulario tiene ${activeErrorCount} error${activeErrorCount > 1 ? "es" : ""}.`
					: ""}
			</p>

			<div className={styles.grid}>
				<aside className={styles.info} aria-label="Información de contacto directo">
					<h2 className={styles.sectionTitle}>Canales directos</h2>
					<dl className={styles.channels}>
						<div className={styles.channel}>
							<dt className={styles.label}>Email directo</dt>
							<dd>
								<a href="mailto:gcanales58@gmail.com" className={styles.channelLink}>
									gcanales58@gmail.com
								</a>
							</dd>
						</div>
						<div className={styles.channel}>
							<dt className={styles.label}>Ubicación</dt>
							<dd>Ica, Perú (GMT-5) · Remoto</dd>
						</div>
						<div className={styles.channel}>
							<dt className={styles.label}>Tiempo de respuesta</dt>
							<dd>Menos de 24 horas</dd>
						</div>
					</dl>
					<div className={styles.profiles}>
						<p className={styles.label}>Perfiles profesionales</p>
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
					<h2 id="contact-form-title" className={styles.sectionTitle}>Escribime</h2>
				{/* Honeypot: invisible para humanos, los bots lo completan */}
				<div className={styles.honeypot} aria-hidden="true">
					<label htmlFor="website">No llenar</label>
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
						Nombre
					</label>
					<input
						id="name"
						name="name"
						type="text"
						className={styles.input}
						placeholder="Tu nombre completo o empresa"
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
						placeholder="tu@email.com"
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
							Mensaje
						</label>
						<span className={styles.charCount}>
							{formData.message.trim().length} caracteres (mín. 10)
						</span>
					</div>
					<textarea
						id="message"
						name="message"
						className={styles.textarea}
						placeholder="Describí los requerimientos de tu proyecto, vacante o consulta técnica..."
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
						{sending ? "Enviando..." : "Enviar Mensaje"}
					</button>
					</div>
				</form>
			</div>
		</div>
	);
}
