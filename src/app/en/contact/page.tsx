import ContactView from "@/app/(es)/contacto/ContactView";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("contact", "en", "Contact | Gustavo Canales",
	"Get in touch about software development, consulting or an engineering role.");

export default function Contact() {
	return <ContactView locale="en" />;
}
