// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Mikui from "./mikui/page";
import Qilqa from "./qilqa/page";

it.each([
	{ Page: Mikui, next: "qilqa", steps: ["Home", "The restaurant", "Directions", "Cafés", "Store"] },
	{ Page: Qilqa, next: "mikui", steps: ["Dashboard", "Menu", "Website"] },
])("keeps the journey and next case in English: $next", ({ Page, next, steps }) => {
	render(<Page />);
	expect(screen.getByRole("heading", { name: "The challenge" })).toBeVisible();
	for (const name of steps) {
		fireEvent.click(screen.getByRole("button", { name }));
		expect(screen.getByRole("heading", { name })).toBeVisible();
		expect(screen.getByRole("link", { name: /Enlarge:/ })).toHaveAttribute("target", "_blank");
	}
	expect(screen.getByRole("link", { name: /Back to projects/ })).toHaveAttribute("href", "/en/projects");
	expect(screen.getByRole("link", { name: /^(Mikui|Qilqa)/ })).toHaveAttribute("href", `/en/projects/${next}`);
});
