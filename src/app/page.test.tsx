// @vitest-environment jsdom

import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

vi.mock("@/components/FeaturedProjects", () => ({
	default: () => <section aria-label="Proyectos destacados" />,
}));

describe("Editorial home", () => {
	it("introduces Gustavo with a real portrait and places selected work before services", () => {
		render(<Home />);

		const hero = screen.getByRole("region", { name: "Gustavo Canales" });
		expect(within(hero).getByRole("heading", { level: 1 })).toHaveTextContent("Gustavo Canales");
		const portrait = within(hero).getByRole("img", { name: "Retrato de Gustavo Canales" });
		expect(portrait).toBeVisible();
		expect(decodeURIComponent(portrait.getAttribute("src") ?? "")).toContain("/home-portrait-cutout.webp");
		const projects = screen.getByRole("region", { name: "Proyectos destacados" });
		const services = screen.getByRole("region", { name: "Cómo puedo ayudarte" });
		expect(projects.compareDocumentPosition(services) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
	});

	it("tracks the mouse relative to the portrait and resets on exit", () => {
		render(<Home />);
		const artwork = screen.getByRole("img", { name: "Retrato de Gustavo Canales" }).parentElement!.parentElement!;
		vi.spyOn(artwork, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 50, 400, 400));
		fireEvent.mouseMove(artwork, { clientX: 400, clientY: 150 });
		expect(artwork.style.getPropertyValue("--portrait-x")).toBe("0.5");
		expect(artwork.style.getPropertyValue("--portrait-y")).toBe("-0.5");
		fireEvent.mouseLeave(artwork);
		expect(artwork.style.getPropertyValue("--portrait-x")).toBe("");
		expect(artwork.style.getPropertyValue("--portrait-y")).toBe("");
	});

	it("keeps the existing project and contact destinations and makes the CV directly available", () => {
		render(<Home />);

		const hero = within(screen.getByRole("region", { name: "Gustavo Canales" }));
		expect(hero.getByRole("link", { name: /^Ver proyectos$/i })).toHaveAttribute("href", "/proyectos");
		expect(hero.getByRole("link", { name: "Contactar" })).toHaveAttribute("href", "/contacto");
		expect(screen.getByRole("link", { name: /^Ver currículum/ })).toHaveAttribute("href", expect.stringContaining("docs.google.com/document/"));
		expect(screen.getByRole("link", { name: "Descargar PDF" })).toHaveAttribute("href", expect.stringContaining("/export?format=pdf"));
	});
});
