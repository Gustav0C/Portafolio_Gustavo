"use client";

import type { Locale } from "@/lib/i18n";
import Image from "next/image";
import { useState } from "react";
import styles from "./case.module.css";

export type Screen = {
	label: string;
	explanation: string;
	file: string;
	alt: string;
	caption: string;
	width: number;
	height: number;
};

const number = (value: number) => String(value).padStart(2, "0");

type Props = { locale: Locale; name: string; problem: string; screens: Screen[] };

export default function Gallery({ locale, name, problem, screens }: Props) {
	const en = locale === "en";
	const [selection, select] = useState<number | null>(null);
	const index = selection ?? 0;
	const activeStep = selection === null ? 0 : selection + 1;
	const steps = [{ label: en ? "The challenge" : "El desafío", explanation: problem }, ...screens];
	const screen = screens[index];
	const src = `/projects/${name}/${screen.file}`;
	const phone = screen.height > screen.width;
	return (
		<>
			<div>
				<div className={styles.narrative} aria-live="polite" aria-atomic="true">
					{steps.map(({ label, explanation }, i) => (
						<div key={label} className={styles.step} aria-hidden={i !== activeStep}>
							<h2>{label}</h2>
							<p>{explanation}</p>
						</div>
					))}
				</div>
				{name === "Qilqa" && <a href="https://qilqa.vercel.app" target="_blank" rel="noreferrer">{en ? "Open Qilqa demo" : "Abrir demo de Qilqa"} ↗</a>}
			</div>
			<div className={styles.controls} role="group" aria-label={en ? `${name} screens` : `Pantallas de ${name}`}>
				{screens.map(({ label }, i) => (
					<button key={label} type="button" aria-pressed={index === i} onClick={() => select(i)}>
						<span aria-hidden="true">{number(i + 1)}</span>{label}
					</button>
				))}
			</div>
			<figure className={styles.gallery}>
				<a href={src} target="_blank" rel="noreferrer" className={styles.stage} aria-label={en ? `Enlarge: ${screen.alt} (new tab)` : `Ampliar: ${screen.alt} (nueva pestaña)`}>
					<span key={src} className={phone ? styles.phone : styles.browser}>
						<Image src={src} alt={screen.alt} width={screen.width} height={screen.height}
							sizes={phone ? "300px" : "(max-width: 1100px) 95vw, 1040px"} />
					</span>
					<span className={styles.zoom} aria-hidden="true">↗</span>
				</a>
				<figcaption>
					<span>{number(index + 1)} / {number(screens.length)}</span>
					{screen.caption}
				</figcaption>
			</figure>
		</>
	);
}
