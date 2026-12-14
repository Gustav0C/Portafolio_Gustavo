import Link from "next/link";
import { MIKUI_ID } from "./MikuiShowcase";
import { QILQA_ID } from "./QilqaShowcase";

export default function CaseLink({ id, className }: { id: string; className?: string }) {
	const name = id === MIKUI_ID ? "Mikui" : id === QILQA_ID ? "Qilqa" : null;
	if (!name) return null;
	return (
		<Link href={`/proyectos/${name.toLowerCase()}`} className={className} aria-label={`Ver caso de estudio de ${name}`}>
			Ver caso de estudio →
		</Link>
	);
}
