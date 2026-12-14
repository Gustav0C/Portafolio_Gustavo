import SiteLayout from "../SiteLayout";
export { metadata } from "../SiteLayout";

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return <SiteLayout locale="es">{children}</SiteLayout>;
}
