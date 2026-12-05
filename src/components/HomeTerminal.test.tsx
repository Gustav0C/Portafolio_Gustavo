// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HomeTerminal from "./HomeTerminal";

beforeEach(() => {
	vi.stubGlobal("matchMedia", () => ({
		matches: true,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));
	vi.stubGlobal("IntersectionObserver", class {
		constructor(private readonly callback: IntersectionObserverCallback) {}

		observe() {
			this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
		}

		disconnect() {}
	});
});

afterEach(() => vi.unstubAllGlobals());

describe("HomeTerminal CV links", () => {
	it("opens the shared CV in Google Docs in a new tab", () => {
		render(<HomeTerminal />);

		const preview = screen.getByRole("link", { name: "Ver currículum vitae (abre en otra pestaña)" });
		expect(preview).toHaveAttribute("href", "https://docs.google.com/document/d/17FiS9MjySj_zKfzYZkmDGGrRdjSF2Ep8/edit?usp=sharing&ouid=117965255400179860083&rtpof=true&sd=true");
		expect(preview).toHaveAttribute("target", "_blank");
		expect(preview).toHaveAttribute("rel", "noopener noreferrer");
	});

	it("links to the PDF export of the same document", () => {
		render(<HomeTerminal />);

		const download = screen.getByRole("link", { name: "Descargar currículum vitae en PDF" });
		expect(download).toHaveAttribute("href", "https://docs.google.com/document/d/17FiS9MjySj_zKfzYZkmDGGrRdjSF2Ep8/export?format=pdf");
	});
});
