"use client";

import { usePathname } from "next/navigation";
import { routes, type Locale } from "@/lib/i18n";
import styles from "@/app/layout.module.css";

export default function LanguageSwitch({ locale }: { locale: Locale }) {
	const path = usePathname();
	const pair = Object.values(routes).find(route => route[locale] === path) ?? routes.home;
	return (
		<div className={styles.languages}>
			{(["es", "en"] as const).map(lang => lang === locale ? (
				<span key={lang} lang={lang}>{lang.toUpperCase()}</span>
			) : (
				<a key={lang} lang={lang} hrefLang={lang} href={pair[lang]} aria-label={lang === "es" ? "Español" : "English"}>
					{lang.toUpperCase()}
				</a>
			))}
		</div>
	);
}
