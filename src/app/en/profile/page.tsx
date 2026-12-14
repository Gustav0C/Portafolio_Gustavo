import { pageMetadata } from "@/lib/i18n";
import ProfileView from "@/app/(es)/perfil/ProfileView";

export const metadata = pageMetadata("profile", "en", "Profile | Gustavo Canales",
	"My experience, education and approach to building software with React, Next.js, TypeScript and AI.");

export default function Page() {
	return <ProfileView locale="en" />;
}
