import CaseStudy from "@/app/(es)/proyectos/CaseStudy";
import { mikuiImages } from "@/app/(es)/proyectos/images";
import { pageMetadata } from "@/lib/i18n";

const summary = "From craving to check-in: a mobile app for finding local restaurants and earning points on each visit.";
export const metadata = pageMetadata("mikui", "en", "Mikui case study | Gustavo Canales", summary);

export default function Mikui() {
	return <CaseStudy
		name="Mikui" locale="en" summary={summary}
		stack="React Native · Expo Router · TypeScript · Supabase"
		problem="Finding a dish you like is only the first step. Where is the restaurant? How do you get there? What brings you back? Mikui connects discovery with a visit: scan a QR code at the restaurant to earn points."
		screens={[
			{ ...mikuiImages[0], label: "Home", alt: "Gold level and recommended restaurants",
				explanation: "What are you in the mood for? Browse recommendations or search for a specific restaurant.",
				caption: "Recommendations appear alongside your point balance and daily challenge." },
			{ ...mikuiImages[1], label: "The restaurant", alt: "Roca Steak House details on the map",
				explanation: "Tap a pin to see what a place offers. Close the details to keep exploring the same neighborhood.",
				caption: "Photos, address and opening hours appear over the map." },
			{ ...mikuiImages[2], label: "Directions", alt: "Walking and driving times to the restaurant",
				explanation: "Plan a route from your location, then open Google Maps or Waze for directions.",
				caption: "Compare walking and driving times before you leave." },
			{ ...mikuiImages[3], label: "Cafés", alt: "Map filtered to show cafés",
				explanation: "Narrow the map to nearby cafés and select one to see what’s on offer and how many points a visit earns.",
				caption: "Category filters keep the neighborhood in view." },
			{ ...mikuiImages[4], label: "Store", alt: "Rewards store with search, categories and featured restaurants",
				explanation: "Check your points after a visit and explore the benefits offered by the rewards club.",
				caption: "The store brings the rewards club and business directory together." },
		]}
		decisions={[
			["One map, two layers", "Leaflet renders the map inside a WebView. React Native handles filters and place details so they feel like the rest of the app. The trade-off is keeping each selection in sync with the corresponding map pin."],
			["Where points are awarded", "The app reads the QR code and sends the check-in to the server. The server records the visit and returns both the points earned and the new balance. Visit history and the home screen use the same record."],
		]}
	/>;
}
