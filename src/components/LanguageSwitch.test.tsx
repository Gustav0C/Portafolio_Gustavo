// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { expect, it, vi } from "vitest";
import LanguageSwitch from "./LanguageSwitch";
import NavLinks from "./NavLinks";
import sitemap from "@/app/sitemap";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

it.each([
	["/", "/en", "Home"], ["/perfil", "/en/profile", "Profile"],
	["/contacto", "/en/contact", "Contact"], ["/proyectos", "/en/projects", "Projects"],
	["/proyectos/mikui", "/en/projects/mikui", "Projects"],
	["/proyectos/qilqa", "/en/projects/qilqa", "Projects"],
])("switches %s to %s and back", (es, en, active) => {
	vi.mocked(usePathname).mockReturnValue(es);
	const { rerender } = render(<LanguageSwitch locale="es" />);
	expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", en);
	vi.mocked(usePathname).mockReturnValue(en);
	rerender(<><LanguageSwitch locale="en" /><NavLinks locale="en" /></>);
	expect(screen.getByRole("link", { name: "Español" })).toHaveAttribute("href", es);
	expect(screen.getByRole("link", { current: "page" })).toHaveAccessibleName(active);
	for (const path of [es, en]) {
		const item = sitemap().find(entry => new URL(entry.url).pathname === path);
		expect(item?.alternates?.languages).toMatchObject({ es: expect.stringContaining(es), en: expect.stringContaining(en) });
	}
});
