import { routes, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { MIKUI_ID } from "./MikuiShowcase";
import { QILQA_ID } from "./QilqaShowcase";

export default function CaseLink({ id, className, locale }: { id: string; locale: Locale; className?: string }) {
	const name = id === MIKUI_ID ? "Mikui" : id === QILQA_ID ? "Qilqa" : null;
	if (!name) return null;
	return (
		<Link href={routes[name === "Mikui" ? "mikui" : "qilqa"][locale]} className={className} aria-label={locale === "en" ? `Read the ${name} case study` : `Ver caso de estudio de ${name}`}>
			{locale === "en" ? "Read case study" : "Ver caso de estudio"} →
		</Link>
	);
}
