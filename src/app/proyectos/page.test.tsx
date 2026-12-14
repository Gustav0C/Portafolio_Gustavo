// @vitest-environment jsdom

import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { Project } from "@/features/projects/types";
import Proyectos from "./page";

vi.mock("@/features/projects/api", () => ({
	fetchProjects: vi.fn(async () => ({ projects, canEdit: false })),
	getAdminToken: vi.fn(),
	importProjectFromGitHub: vi.fn(),
	persistProjects: vi.fn(),
	validateAdminToken: vi.fn(),
	uploadProjectImage: vi.fn(),
}));

const projects: Project[] = [
	{
		id: "cli",
		title: "Herramienta CLI",
		description: "Una herramienta de código abierto.",
		image: "/projects/cli.png",
		technologies: ["Go"],
		stars: 2,
		githubUrl: "https://github.com/example/cli",
		projectType: "system",
	},
	{
		id: "app",
		title: "Aplicación de pedidos",
		description: "Una aplicación comercial.",
		image: "/projects/app.png",
		technologies: ["React Native"],
		stars: 0,
		githubUrl: "https://github.com/example/app",
		demoUrl: "https://example.com/app",
		isPrivate: true,
		projectType: "mobile",
	},
];

it("lista los proyectos en orden editorial y anuncia el filtro seleccionado", async () => {
	render(<Proyectos />);

	await screen.findByRole("heading", { name: "Herramienta CLI", level: 3 });
	const visibleTitles = () => screen.getAllByRole("article").map((article) =>
		within(article).getByRole("heading", { level: 3 }).textContent,
	);
	expect(visibleTitles()).toEqual(["Aplicación de pedidos", "Herramienta CLI"]);
	expect(screen.getByRole("img", { name: "Aplicación de pedidos - Captura de app móvil" })).toBeInTheDocument();
	expect(screen.getByRole("img", { name: "Herramienta CLI - Captura de terminal o sistema" })).toBeInTheDocument();
	expect(screen.getByRole("link", { name: "Ver Herramienta CLI en GitHub" })).toHaveAttribute("href", projects[0].githubUrl);
	expect(screen.queryByRole("link", { name: "Ver Aplicación de pedidos en GitHub" })).not.toBeInTheDocument();
	expect(screen.getByRole("link", { name: "Ver demo de Aplicación de pedidos" })).toHaveAttribute("href", projects[1].demoUrl);
	expect(screen.queryByRole("button", { name: "Agregar Proyecto" })).not.toBeInTheDocument();

	const all = screen.getByRole("button", { name: "Todos (2)" });
	const commercial = screen.getByRole("button", { name: "Aplicaciones Principales (1)" });
	const openSource = screen.getByRole("button", { name: "Open Source (1)" });
	const expectSelected = (selected: HTMLElement) => {
		for (const button of [all, commercial, openSource]) {
			expect(button).toHaveAttribute("aria-pressed", String(button === selected));
		}
	};

	expectSelected(all);
	fireEvent.click(openSource);
	expectSelected(openSource);
	expect(visibleTitles()).toEqual(["Herramienta CLI"]);
	expect(screen.getByText("[PRJ-02]")).toBeInTheDocument();

	fireEvent.click(commercial);
	expectSelected(commercial);
	expect(visibleTitles()).toEqual(["Aplicación de pedidos"]);

	fireEvent.click(all);
	expectSelected(all);
	expect(visibleTitles()).toEqual(["Aplicación de pedidos", "Herramienta CLI"]);
});
