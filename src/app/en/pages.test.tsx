// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import Home from "./page";
import Profile from "./profile/page";

vi.mock("@/components/FeaturedProjects", () => ({ default: () => null }));

it("keeps home calls to action in English", () => {
	render(<Home />);
	expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "/en/projects");
	expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", "/en/contact");
	expect(screen.getByRole("heading", { name: "How I can help" })).toBeVisible();
});

it("presents the profile, experience and direct contact in English", () => {
	render(<Profile />);
	expect(screen.getByRole("heading", { name: "Work experience" })).toBeVisible();
	expect(screen.getByText("Full Stack Developer & Web Consultant")).toBeVisible();
	expect(screen.getByRole("link", { name: /Contact form/ })).toHaveAttribute("href", "/en/contact");
});
