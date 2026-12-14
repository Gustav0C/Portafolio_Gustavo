// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Contact from "./page";

afterEach(() => { vi.restoreAllMocks(); });

it("validates, handles a server error and links to English projects after success", async () => {
	const request = vi.spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(Response.json({ error: "Demasiados intentos. Intenta de nuevo en un minuto." }, { status: 429 }))
		.mockResolvedValueOnce(Response.json({ success: true }));
	render(<Contact />);
	const submit = screen.getByRole("button", { name: "Send message" });
	fireEvent.click(submit);
	expect(screen.getByText("Name is required")).toBeVisible();
	expect(screen.getByText("Email is required")).toBeVisible();
	expect(screen.getByText("Message is required")).toBeVisible();
	expect(request).not.toHaveBeenCalled();
	for (const [label, value] of Object.entries({ Name: "Test", Email: "test@example.com", Message: "A project inquiry" })) {
		fireEvent.change(screen.getByLabelText(label), { target: { value } });
	}
	fireEvent.click(submit);
	expect(await screen.findByRole("alert")).toHaveTextContent("Too many attempts. Try again in a minute.");
	expect(screen.getByLabelText("Message")).toHaveValue("A project inquiry");
	fireEvent.click(submit);
	expect(await screen.findByRole("status")).toHaveTextContent("Message sent!");
	expect(screen.getByRole("link", { name: /View projects/ })).toHaveAttribute("href", "/en/projects");
	expect(request).toHaveBeenCalledTimes(2);
	expect(request).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
});
