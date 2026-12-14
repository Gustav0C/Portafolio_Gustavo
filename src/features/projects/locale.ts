import type { Locale } from "@/lib/i18n";
import type { Project } from "./types";

// Project identifiers are stable across edits. Never write translations back to the catalog.
const descriptions = new Map([
	["1793469351560", "Mikui helps food lovers discover local restaurants, get directions and earn points by scanning a QR code when they visit."],
	["1793468998560", "A SaaS platform for restaurants and cafés. Guests browse a digital menu and order at the table or via WhatsApp. Restaurants manage orders, loyalty and QR-based feedback."],
	["1793464223258", "A file recovery tool that uses file carving to recover deleted files from USB drives."],
	["1793463553072", "No description available."],
	["1793463383342", "A command-line generator for permanent, static QR codes. Export as PNG, WebP, SVG or ANSI terminal output."],
	["1793463263868", "A minimalist Pomodoro timer for focused work sessions."],
	["1793463235517", "A URL shortener with a minimalist interface and QR code support."],
]);

export function projectDescription(project: Project, locale: Locale) {
	return locale === "en" ? descriptions.get(project.id) ?? project.description : project.description;
}
