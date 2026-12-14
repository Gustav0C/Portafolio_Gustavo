import SiteLayout, { metadata as shared } from "../SiteLayout";

export const metadata = {
	metadataBase: shared.metadataBase, authors: shared.authors, creator: shared.creator,
	publisher: shared.publisher, robots: shared.robots, verification: shared.verification,
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
	return <SiteLayout locale="en">{children}</SiteLayout>;
}
