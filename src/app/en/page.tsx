import { pageMetadata } from "@/lib/i18n";
import HomeView from "@/app/(es)/HomeView";

export const metadata = pageMetadata("home", "en", "Gustavo Canales | Full Stack Developer",
	"Explore my web and mobile projects, AI integrations and software development services.");

export default function Page() {
	return <HomeView locale="en" />;
}
