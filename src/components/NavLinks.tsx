"use client";

import { activeRoute, navigation, type Locale } from "@/lib/i18n";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/layout.module.css";

type NavLinksProps = {
	locale?: Locale;
	className?: string;
	onNavigate?: () => void;
	id?: string;
};

export default function NavLinks({
	locale = "es",
	className = "",
	onNavigate,
	id,
}: NavLinksProps) {
	const pathname = usePathname();
	const links = navigation(locale);

	return (
		<ul id={id} className={`${styles.navLinks} ${className}`.trim()}>
			{links.map(({ href, label, index }) => {
				const isActive = activeRoute(pathname, href, locale);
				return (
					<li key={href}>
						<Link
							href={href}
							aria-current={isActive ? "page" : undefined}
							className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
							onClick={onNavigate}
						>
							<span className={styles.navIndex} aria-hidden="true">
								{isActive ? "✳" : index}
							</span>
							<span className={styles.navLabel}>{label}</span>
						</Link>
					</li>
				);
			})}
		</ul>
	);
}
