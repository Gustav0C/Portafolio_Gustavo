import ProjectsView from "@/app/(es)/proyectos/ProjectsView";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("projects", "en", "Projects | Gustavo Canales",
	"Browse my commercial web applications, mobile apps and open-source developer tools.");

export default function Projects() {
	return <ProjectsView locale="en" />;
}
