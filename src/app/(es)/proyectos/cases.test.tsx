// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Mikui, { metadata as mikui } from "./mikui/page";
import Qilqa, { metadata as qilqa } from "./qilqa/page";
import sitemap from "@/app/sitemap";

it.each([
	{ Page: Mikui, name: "Mikui", metadata: mikui, first: "005206", next: "005230", label: "El restaurante", tech: "Leaflet" },
	{ Page: Qilqa, name: "Qilqa", metadata: qilqa, first: "003300", next: "004143", label: "La carta", tech: "WhatsApp" },
])("presents $name with its own canonical and selectable real screens", ({ Page, name, metadata, first, next, label, tech }) => {
	render(<Page />);
	expect(screen.getByRole("heading", { level: 1, name })).toBeVisible();
	expect(screen.getByText(new RegExp(tech), { selector: "p" })).toBeVisible();
	const url = `https://gcanales.is-a.dev/proyectos/${name.toLowerCase()}`;
	expect(metadata.alternates?.canonical).toBe(url);
	expect(sitemap().some(item => item.url.endsWith(`/proyectos/${name.toLowerCase()}`))).toBe(true);
	const image = () => decodeURIComponent(screen.getByRole("img").getAttribute("src") ?? "");
	expect(image()).toContain(first);
	const caption = screen.getByRole("figure").querySelector("figcaption")!;
	expect(caption).toHaveTextContent(name === "Mikui" ? "01 / 05" : "01 / 03");
	expect(caption).toHaveTextContent(name === "Mikui" ? "Las recomendaciones" : "En el panel");
	expect(screen.getByRole("heading", { name: "El desafío" })).toBeVisible();
	const choice = screen.getByRole("button", { name: label });
	fireEvent.click(choice);
	expect(choice).toHaveAttribute("aria-pressed", "true");
	expect(screen.queryByRole("heading", { name: "El desafío" })).toBeNull();
	const heading = screen.getByRole("heading", { name: label, level: 2 });
	expect(heading.nextElementSibling).toHaveTextContent(name === "Mikui" ? "elegir dónde comer" : "sin instalar una app");
	expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
	expect(image()).toContain(next);
	expect(caption).toHaveTextContent(name === "Mikui" ? "02 / 05" : "02 / 03");
	expect(caption).toHaveTextContent(name === "Mikui" ? "La ficha muestra" : "Al escanear el QR");
	expect(screen.getByRole("link", { name: /Ampliar:/ }).getAttribute("href")).toContain(next);
	fireEvent.click(screen.getByRole("button", { name: name === "Mikui" ? "Inicio" : "El panel" }));
	expect(screen.getByRole("heading", { name: name === "Mikui" ? "Inicio" : "El panel" })).toBeVisible();
	expect(image()).toContain(first);
	expect(screen.getByRole("link", { name: /Volver a proyectos/ })).toHaveAttribute("href", "/proyectos");
});
