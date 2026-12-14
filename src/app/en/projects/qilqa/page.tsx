import CaseStudy from "@/app/(es)/proyectos/CaseStudy";
import { qilqaImages } from "@/app/(es)/proyectos/images";
import { pageMetadata } from "@/lib/i18n";

const summary = "A digital menu that connects a guest’s phone to the restaurant’s order dashboard.";
export const metadata = pageMetadata("qilqa", "en", "Qilqa case study | Gustavo Canales", summary);

export default function Qilqa() {
	return <CaseStudy
		name="Qilqa" locale="en" summary={summary}
		stack="Next.js · React · TypeScript · Tailwind CSS · Supabase"
		problem="Changing a price shouldn’t mean reprinting the QR code on every table. With Qilqa, staff update the menu in the dashboard. Guests see the latest version in their browser, with no download or account required."
		screens={[
			{ ...qilqaImages[0], label: "Dashboard", alt: "Restaurant dashboard with live orders and menu performance",
				explanation: "Restaurant staff can review orders from the current shift, check average order value and identify popular dishes.",
				caption: "The team manages orders and menu items from the same dashboard." },
			{ ...qilqaImages[1], label: "Menu", alt: "Restaurant Galindo mobile menu with dishes, prices and order buttons",
				explanation: "Guests open the menu at their table, filter by category and decide what to order at their own pace.",
				caption: "Scanning the QR code lets guests search for dishes and compare prices." },
			{ ...qilqaImages[2], label: "Website", alt: "Qilqa website showing a digital menu and QR code",
				explanation: "Owners can explore how the menu works, compare plans and read frequently asked questions before signing up.",
				caption: "The website previews the experience before a restaurant sets up its menu." },
		]}
		decisions={[
			["One permanent address", "The printed QR code points to the menu’s URL. Next.js identifies the restaurant and loads its dishes on the server. React handles search and selection on the phone without a page reload."],
			["Two ways to order", "Depending on the restaurant’s setup, orders appear on the dashboard with a table number or open as a prefilled WhatsApp message. The latter uses a familiar channel, but the conversation continues outside Qilqa."],
		]}
	/>;
}
