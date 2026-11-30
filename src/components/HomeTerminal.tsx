"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Check, Copy, Download, Terminal as TerminalIcon } from "lucide-react";
import GhostAvatar from "./GhostAvatar";
import styles from "./HomeTerminal.module.css";

interface TerminalStep {
	id: string;
	command: string;
	outputType: "code" | "status" | "actions";
}

const steps: TerminalStep[] = [
	{
		id: "step-1",
		command: "cat architecture.ts",
		outputType: "code",
	},
	{
		id: "step-2",
		command: "npx gcanales --status",
		outputType: "status",
	},
	{
		id: "step-3",
		command: "quick_actions",
		outputType: "actions",
	},
];

const CV_CONTENT = `GUSTAVO CANALES — FULL STACK ENGINEER & AI INTEGRATOR
Email: gcanales58@gmail.com
Ubicación: Ica, Perú (Remoto / Híbrido)
Portfolio: https://gcanales.is-a.dev
GitHub: https://github.com/Gustav0C
LinkedIn: https://www.linkedin.com/in/gscp/

CORE STACK:
- Frontend: Next.js 16, React 19, TypeScript
- Backend: Node.js, Python, REST APIs, Microservicios
- AI: Integración de Agentes Autónomos, LLMs, Tool Calling
- Arquitectura: Clean Architecture, Tipado Estricto, Testing

EXPERIENCIA & ENFOQUE:
Desarrollo de aplicaciones web escalables de alto rendimiento y automatización de procesos digitales sin fricción.`;

const TYPING_SPEED = 24;

export default function HomeTerminal() {
	const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
	const [typedChars, setTypedChars] = useState<number>(0);
	const [isTyping, setIsTyping] = useState<boolean>(true);
	const [done, setDone] = useState<boolean>(false);
	const [reducedMotion, setReducedMotion] = useState<boolean>(false);
	const [mounted, setMounted] = useState<boolean>(false);

	// Action feedbacks
	const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
	const [downloadedCv, setDownloadedCv] = useState<boolean>(false);

	const sectionRef = useRef<HTMLDivElement>(null);
	const liveRegionRef = useRef<HTMLDivElement>(null);

	// Handle copy email
	const handleCopyEmail = useCallback(async () => {
		try {
			await navigator.clipboard.writeText("gcanales58@gmail.com");
			setCopiedEmail(true);
			setTimeout(() => setCopiedEmail(false), 2500);
		} catch {
			// Fallback
			setCopiedEmail(true);
			setTimeout(() => setCopiedEmail(false), 2500);
		}
	}, []);

	// Handle download CV
	const handleDownloadCv = useCallback(() => {
		try {
			const blob = new Blob([CV_CONTENT], { type: "text/plain;charset=utf-8" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "Gustavo_Canales_CV.txt";
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			URL.revokeObjectURL(url);

			setDownloadedCv(true);
			setTimeout(() => setDownloadedCv(false), 2500);
		} catch {
			// Fallback: copy profile URL
			navigator.clipboard?.writeText("https://gcanales.is-a.dev/perfil");
			setDownloadedCv(true);
			setTimeout(() => setDownloadedCv(false), 2500);
		}
	}, []);

	// Check reduced motion preference
	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setMounted(true);
		const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReducedMotion(mediaQuery.matches);

		const handler = (event: MediaQueryListEvent) => {
			setReducedMotion(event.matches);
		};

		mediaQuery.addEventListener("change", handler);
		return () => mediaQuery.removeEventListener("change", handler);
	}, []);

	// IntersectionObserver for trigger
	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					observer.disconnect();
					if (reducedMotion) {
						setActiveStepIndex(steps.length);
						setDone(true);
						setIsTyping(false);
					}
				}
			},
			{ threshold: 0.2 },
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, [reducedMotion]);

	// Typing loop
	useEffect(() => {
		if (reducedMotion || !mounted || done) return;

		if (activeStepIndex >= steps.length) {
			const finishTimer = setTimeout(() => {
				setDone(true);
				setIsTyping(false);
			}, 0);
			return () => clearTimeout(finishTimer);
		}

		const currentStep = steps[activeStepIndex];

		if (typedChars < currentStep.command.length) {
			const timer = setTimeout(() => {
				setTypedChars((prev) => prev + 1);
			}, TYPING_SPEED);
			return () => clearTimeout(timer);
		} else {
			// Finished typing this command, wait briefly then show output and proceed to next step
			const pauseTimer = setTimeout(() => {
				setIsTyping(false);
			}, 0);

			const nextTimer = setTimeout(() => {
				if (activeStepIndex + 1 < steps.length) {
					setActiveStepIndex((prev) => prev + 1);
					setTypedChars(0);
					setIsTyping(true);
				} else {
					setDone(true);
				}
			}, 280);

			return () => {
				clearTimeout(pauseTimer);
				clearTimeout(nextTimer);
			};
		}
	}, [activeStepIndex, typedChars, reducedMotion, mounted, done]);

	const renderHeader = () => (
		<div className={styles.terminalHeader}>
			<div className={styles.windowControls} aria-hidden="true">
				<span className={styles.controlDot} />
				<span className={styles.controlDot} />
				<span className={styles.controlDot} />
			</div>
			<div className={styles.terminalTitle}>
				<TerminalIcon size={12} className={styles.termIcon} aria-hidden="true" />
				<span>gscp@workstation: ~/architecture</span>
			</div>
			<div className={styles.sessionBadge} title="Sesión activa: gscp">
				<GhostAvatar size={16} className={styles.headerGhost} />
			</div>
		</div>
	);

	if (!mounted) {
		return (
			<div ref={sectionRef} className={styles.terminal}>
				{renderHeader()}
				<div className={styles.terminalBody} />
			</div>
		);
	}

	return (
		<div ref={sectionRef} className={styles.terminal}>
			{renderHeader()}
			<div className={styles.terminalBody}>
				<div
					ref={liveRegionRef}
					aria-live="polite"
					aria-atomic="true"
					className={styles.liveRegion}
				/>

				{steps.map((step, idx) => {
					// Check if this step has been reached
					if (idx > activeStepIndex && !done && !reducedMotion) return null;

					const isCurrentStep = idx === activeStepIndex && !done && !reducedMotion;
					const commandText = isCurrentStep
						? step.command.slice(0, typedChars)
						: step.command;
					const isCommandFinished = !isCurrentStep || typedChars >= step.command.length;

					return (
						<div key={step.id} className={styles.stepBlock}>
							{/* Command Line */}
							<div className={styles.commandLine}>
								<span className={styles.prompt}>$</span>
								<span className={styles.commandText}>{commandText}</span>
								{isCurrentStep && isTyping && <span className={styles.cursor} />}
							</div>

							{/* Output (only show once command is typed) */}
							{isCommandFinished && (
								<div className={styles.outputBlock}>
									{step.outputType === "code" && (
										<div className={styles.codeOutput}>
											<span className={styles.codeKeyword}>const</span>{" "}
											<span className={styles.codeVar}>stack</span> = [
											<div className={styles.codeArray}>
												<span className={styles.codeItem}>&quot;Next.js / React&quot;</span>,{" "}
												<span className={styles.codeItem}>&quot;TypeScript&quot;</span>,{" "}
												<span className={styles.codeItem}>&quot;AI Agents &amp; LLMs&quot;</span>,{" "}
												<span className={styles.codeItem}>&quot;Cloud &amp; APIs&quot;</span>
											</div>
											];
										</div>
									)}

									{step.outputType === "status" && (
										<div className={styles.statusOutput}>
											<div className={styles.statusRow}>
												<span className={styles.statusBullet} />
												<span className={styles.statusKey}>latency:</span>
												<span className={styles.statusValHighlight}>24ms (optimal)</span>
											</div>
											<div className={styles.statusRow}>
												<span className={styles.statusKey}>active:</span>
												<span className={styles.statusProjects}>
													<span className={styles.tagProject}>./projects/qilqa</span>
													<span className={styles.tagProject}>./projects/pos-system</span>
												</span>
											</div>
										</div>
									)}

									{step.outputType === "actions" && (
										<div className={styles.actionsOutput}>
											<span className={styles.actionHint}>{"// acciones rápidas:"}</span>
											<div className={styles.actionsRow}>
												<button
													type="button"
													className={`${styles.actionBtn} ${copiedEmail ? styles.actionBtnSuccess : ""}`}
													onClick={handleCopyEmail}
													aria-label="Copiar correo electrónico al portapapeles"
												>
													{copiedEmail ? (
														<>
															<Check size={13} className={styles.btnIcon} aria-hidden="true" />
															<span>¡Copiado!</span>
														</>
													) : (
														<>
															<Copy size={13} className={styles.btnIcon} aria-hidden="true" />
															<span>copy email</span>
														</>
													)}
												</button>

												<button
													type="button"
													className={`${styles.actionBtn} ${downloadedCv ? styles.actionBtnSuccess : ""}`}
													onClick={handleDownloadCv}
													aria-label="Descargar currículum vitae"
												>
													{downloadedCv ? (
														<>
															<Check size={13} className={styles.btnIcon} aria-hidden="true" />
															<span>¡Descargado!</span>
														</>
													) : (
														<>
															<Download size={13} className={styles.btnIcon} aria-hidden="true" />
															<span>download cv</span>
														</>
													)}
												</button>
											</div>
										</div>
									)}
								</div>
							)}
						</div>
					);
				})}

				{/* Final prompt with resting cursor */}
				{done && (
					<div className={styles.commandLine}>
						<span className={styles.prompt}>$</span>
						<span className={styles.cursor} />
					</div>
				)}
			</div>
		</div>
	);
}
