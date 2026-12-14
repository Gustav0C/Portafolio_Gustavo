// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { expect, it, vi } from "vitest";
import NavLinks from "./NavLinks";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

it("marks only the current page with a star and restores its number after navigation", () => {
	vi.mocked(usePathname).mockReturnValue("/");
	const { rerender } = render(<NavLinks />);
	const home = screen.getByRole("link", { name: "Inicio" });
	const profile = screen.getByRole("link", { name: "Perfil" });
	expect(screen.getByRole("link", { current: "page" })).toBe(home);
	expect(home).toHaveTextContent("✳Inicio");
	expect(profile).toHaveTextContent("02Perfil");

	vi.mocked(usePathname).mockReturnValue("/perfil");
	rerender(<NavLinks />);
	expect(screen.getByRole("link", { current: "page" })).toBe(profile);
	expect(home).toHaveTextContent("01Inicio");
	expect(profile).toHaveTextContent("✳Perfil");
});
