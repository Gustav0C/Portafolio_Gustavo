// @vitest-environment jsdom

import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { Project } from "@/features/projects/types";
import Proyectos from "./page";
import Projects from "@/app/en/projects/page";
import { fetchProjects } from "@/features/projects/api";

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

it("keeps English filters, descriptions and case links together", async () => {
	const mikui = { ...projects[1], id: "1793469351560", title: "Mikui" };
	vi.mocked(fetchProjects).mockResolvedValueOnce({ projects: [mikui, projects[0]], canEdit: false });
	render(<Projects />);
	expect(await screen.findByRole("link", { name: "Read the Mikui case study" })).toHaveAttribute("href", "/en/projects/mikui");
	expect(screen.getByText(/discover local restaurants/i)).toBeVisible();
	fireEvent.click(screen.getByRole("button", { name: /Open Source/ }));
	expect(screen.queryByText("Mikui")).toBeNull();
	expect(screen.getByText(projects[0].description)).toBeVisible();
});

it("presenta la pantalla de Mikui sin un enlace vacío y conserva los otros proyectos móviles", async () => {
	const mikui = { ...projects[1], id: "1793469351560", title: "Mikui", image: "/projects/mikui.png", githubUrl: "", demoUrl: "" };
	vi.mocked(fetchProjects).mockResolvedValueOnce({ projects: [mikui, projects[1]], canEdit: false });
	render(<Proyectos />);

	const figure = await screen.findByRole("figure", { name: "Mikui" });
	const image = within(figure).getByRole("img", { name: "Mikui - Captura de app móvil" });
	expect(decodeURIComponent(image.getAttribute("src") ?? "")).toContain(mikui.image);
	expect(image.closest("a")).toBeNull();
	expect(screen.getByRole("link", { name: "Ver caso de estudio de Mikui" })).toHaveAttribute("href", "/proyectos/mikui");
	expect(within(figure).getByRole("img", { name: "Mikui: ruta al restaurante en el mapa" })).toBeVisible();
	expect(screen.getByRole("img", { name: "Aplicación de pedidos - Captura de app móvil" }).closest("a")).toHaveAttribute("href", projects[1].demoUrl);
});

it("muestra el panel de Qilqa con su carta móvil y mantiene el acceso a la demo", async () => {
	const qilqa = { ...projects[1], id: "1793468998560", title: "Qilqa", projectType: "web" as const };
	vi.mocked(fetchProjects).mockResolvedValueOnce({ projects: [qilqa], canEdit: false });
	render(<Proyectos />);

	const figure = await screen.findByRole("figure", { name: "Qilqa" });
	const dashboard = within(figure).getByRole("img", { name: "Qilqa - Captura de pantalla" });
	const menu = within(figure).getByRole("img", { name: "Qilqa: carta digital en el celular" });
	expect(decodeURIComponent(dashboard.getAttribute("src") ?? "")).toContain("003300");
	expect(decodeURIComponent(menu.getAttribute("src") ?? "")).toContain("004143");
	expect(dashboard.closest("a")).toHaveAttribute("href", qilqa.demoUrl);
	expect(screen.getByRole("link", { name: "Ver caso de estudio de Qilqa" })).toHaveAttribute("href", "/proyectos/qilqa");
	expect(screen.getByRole("link", { name: "Ver demo de Qilqa" })).toHaveAttribute("href", qilqa.demoUrl);
});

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
