import Image from "next/image";
import styles from "./MikuiShowcase.module.css";

// The project ID stays stable when its screenshot or display name changes.
export const MIKUI_ID = "1793469351560";

const originalCover = "/projects/1793513664993-Screenshot_20261031-125453_Mikui.png";
const homeScreen = "/projects/Mikui/Screenshot_20261214-005206_Mikui.png";
const mapScreen = "/projects/Mikui/Screenshot_20261214-005241_Mikui.png";

type Props = { locale?: "es" | "en"; src: string; alt: string; title: string; className?: string };

export default function MikuiShowcase({ locale = "es", src, alt, title, className }: Props) {
	return (
		<figure className={`${styles.scene} ${className ?? ""}`} aria-label={title}>
			<div className={styles.art} aria-hidden="true">
				<div className={styles.pass}>
					<strong>Mikui</strong>
					<span>{locale === "en" ? "Rewards" : "Recompensas"}</span>
					<div>✦ ✦ ✦ ✦ ✧</div>
				</div>
				<svg className={styles.chili} viewBox="0 0 90 90" fill="none">
					<path fill="#b62238" d="M10 73Q45 68 50 33C53 9 83 17 81 35C77 66 39 84 10 73Z" />
					<path stroke="#eb6253" strokeWidth="6" strokeLinecap="round" d="M35 68Q58 59 60 35" />
					<path fill="#455730" d="M52 25Q58 13 68 17Q71 9 83 5L85 10Q76 12 73 20Q85 23 82 37L75 31L70 37L64 27L54 32Z" />
				</svg>
				<svg className={styles.lime} viewBox="0 0 100 100">
					<circle cx="50" cy="50" r="49" fill="#768834" />
					<circle cx="50" cy="50" r="43" fill="#fff4c1" />
					{Array.from({ length: 8 }, (_, i) => (
						<path key={i} transform={`rotate(${i * 45} 50 50)`} fill={i % 2 ? "#c2ce55" : "#acbd44"} d="M52 44L52 12Q67 12 75 22Z" />
					))}
				</svg>
				<svg className={styles.leaves} viewBox="0 0 100 80" fill="#506b38">
					<path d="M7 69C3 48 13 18 67 15Q59 62 7 69Z" />
					<path d="M25 71Q57 42 91 58Q64 85 25 71Z" fill="#85933f" />
					<path d="M7 69Q19 46 51 27" fill="none" stroke="#93a650" strokeWidth="2" />
				</svg>
				<span className={styles.spark}>✦</span>
			</div>
			<div className={styles.phone}>
				<Image src={src === originalCover ? homeScreen : src} alt={alt} width={1220} height={2712} sizes="(max-width: 480px) 45vw, 224px" />
			</div>
			<div className={styles.mapPhone}>
				<Image src={mapScreen} alt={locale === "en" ? "Mikui: route to the restaurant" : "Mikui: ruta al restaurante en el mapa"} width={1220} height={2712} sizes="(max-width: 480px) 27vw, 148px" />
			</div>
		</figure>
	);
}
