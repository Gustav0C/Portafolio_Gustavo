import Image from "next/image";
import styles from "./QilqaShowcase.module.css";

export const QILQA_ID = "1793468998560";

const screens = {
	website: { src: "/projects/Qilqa/Captura de pantalla 2026-12-14 003205.png", width: 1916, height: 945 },
	dashboard: { src: "/projects/Qilqa/Captura de pantalla 2026-12-14 003300.png", width: 1917, height: 946 },
};

const menu = "/projects/Qilqa/Screenshot_20261214-004143_Chrome (1) (1).png";

type Props = { locale?: "es" | "en";
	title: string;
	view: keyof typeof screens;
	alt: string;
	className?: string;
	demoUrl?: string;
};

export default function QilqaShowcase({ locale = "es", title, view, alt, className, demoUrl }: Props) {
	const devices = (
		<>
			<div className={styles.laptop}>
				<div className={styles.screen}>
					<Image {...screens[view]} alt={alt} sizes="(max-width: 740px) 70vw, 440px" />
				</div>
				<div className={styles.base} aria-hidden="true" />
			</div>
			<div className={styles.phone}>
				<Image src={menu} alt={locale === "en" ? "Qilqa: digital menu on a phone" : "Qilqa: carta digital en el celular"} width={1220} height={2270} sizes="(max-width: 740px) 22vw, 124px" />
			</div>
		</>
	);

	return (
		<figure className={`${styles.scene} ${className ?? ""}`} aria-label={title}>
			<div className={styles.art} aria-hidden="true">
				<svg viewBox="0 0 72 56" className={styles.cloche} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
					<path d="M10 40a26 26 0 0 1 52 0Z" fill="#fff2e0" />
					<path d="M4 45h64M12 51h48M36 14V8m-5 0h10M19 32q2-6 8-9" />
				</svg>
				<span className={styles.spark}>✦</span>
				<span className={styles.smallSpark}>✦</span>
			</div>
			{demoUrl ? (
				<a className={styles.devices} href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={locale === "en" ? `View ${title}` : `Ver proyecto ${title}`}>
					{devices}
				</a>
			) : (
				<div className={styles.devices}>{devices}</div>
			)}
		</figure>
	);
}
