// @vitest-environment jsdom

import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Contacto from "./page";

vi.mock("next/navigation", () => ({
	usePathname: () => "/",
}));

function mockFetchSuccess() {
	return vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
		new Response(JSON.stringify({ success: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" },
		}),
	);
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe("Contacto A11y", () => {
	it("presenta un índice editorial y distingue el formulario de los canales directos", () => {
		render(<Contacto />);

		expect(screen.getByText("04 / Contacto")).toBeVisible();
		expect(screen.getByRole("heading", { level: 1, name: "Contacto" })).toBeVisible();
		expect(screen.getByRole("heading", { level: 2, name: "Canales directos" })).toBeVisible();
		expect(screen.getByRole("form", { name: "Escribime" })).toBeVisible();
		expect(screen.getByRole("link", { name: "gcanales58@gmail.com" })).toHaveAttribute(
			"href",
			"mailto:gcanales58@gmail.com",
		);
	});

	it("mantiene el envío pendiente y conserva los campos al recibir un error", async () => {
		let respond!: (response: Response) => void;
		const response = new Promise<Response>((resolve) => { respond = resolve; });
		const fetchMock = vi.spyOn(globalThis, "fetch").mockReturnValueOnce(response);
		render(<Contacto />);

		const name = screen.getByLabelText("Nombre");
		const email = screen.getByLabelText("Email");
		const message = screen.getByLabelText("Mensaje");
		const values = {
			name: "Test",
			email: "a-long-contact-address-for-a-narrow-layout@example.com",
			message: "Este es un mensaje largo",
		};
		fireEvent.change(name, { target: { value: values.name } });
		fireEvent.change(email, { target: { value: values.email } });
		fireEvent.change(message, { target: { value: values.message } });
		fireEvent.click(screen.getByRole("button", { name: "Enviar Mensaje" }));

		expect(screen.getByRole("button", { name: "Enviando..." })).toBeDisabled();
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [endpoint, options] = fetchMock.mock.calls[0];
		expect(endpoint).toBe("/api/contact");
		expect(options).toMatchObject({
			method: "POST",
			headers: { "Content-Type": "application/json" },
		});
		expect(JSON.parse(String(options?.body))).toEqual({
			...values,
			website: "",
			loadTimestamp: expect.any(Number),
		});

		respond(new Response(JSON.stringify({ error: "No se pudo enviar el mensaje" }), {
			status: 500,
		}));
		expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo enviar el mensaje");
		expect(screen.getByRole("button", { name: "Enviar Mensaje" })).toBeEnabled();
		expect(name).toHaveValue(values.name);
		expect(email).toHaveValue(values.email);
		expect(message).toHaveValue(values.message);
	});

	it("asocia errores con inputs mediante aria-describedby y aria-invalid", async () => {
		render(<Contacto />);

		const submitBtn = screen.getByRole("button", { name: /Enviar Mensaje/i });
		fireEvent.click(submitBtn);

		const nameInput = screen.getByLabelText(/Nombre/i);
		const emailInput = screen.getByLabelText(/Email/i);
		const messageInput = screen.getByLabelText(/Mensaje/i);

		expect(nameInput).toHaveAttribute("aria-invalid", "true");
		expect(nameInput).toHaveAttribute("aria-describedby", "contact-name-error");
		expect(screen.getByText(/El nombre es requerido/i)).toHaveAttribute(
			"role",
			"alert",
		);

		expect(emailInput).toHaveAttribute("aria-invalid", "true");
		expect(emailInput).toHaveAttribute(
			"aria-describedby",
			"contact-email-error",
		);

		expect(messageInput).toHaveAttribute("aria-invalid", "true");
		expect(messageInput).toHaveAttribute(
			"aria-describedby",
			"contact-message-error",
		);
	});

	it("anuncia éxito con role status y aria-live", async () => {
		mockFetchSuccess();
		render(<Contacto />);

		// Fill form
		fireEvent.change(screen.getByLabelText(/Nombre/i), {
			target: { value: "Test" },
		});
		fireEvent.change(screen.getByLabelText(/Email/i), {
			target: { value: "test@test.com" },
		});
		fireEvent.change(screen.getByLabelText(/Mensaje/i), {
			target: { value: "Este es un mensaje largo" },
		});

		fireEvent.click(screen.getByRole("button", { name: /Enviar Mensaje/i }));

		// Wait for fetch to resolve
		await new Promise((r) => setTimeout(r, 100));

		const successMsg = screen.getByText(/¡Mensaje enviado!/i).parentElement;
		expect(successMsg).toHaveAttribute("role", "status");
		expect(successMsg).toHaveAttribute("aria-live", "polite");
	});

	it("actualiza el resumen de errores en vivo", async () => {
		render(<Contacto />);

		const submitBtn = screen.getByRole("button", { name: /Enviar Mensaje/i });
		fireEvent.click(submitBtn);

		// Initially 3 errors
		expect(
			screen.getByText(/El formulario tiene 3 errores/i),
		).toBeInTheDocument();

		fireEvent.change(screen.getByLabelText(/Nombre/i), {
			target: { value: "User" },
		});

		// Should update to 2 errors (since handleChange removes the error)
		expect(
			screen.getByText(/El formulario tiene 2 errores/i),
		).toBeInTheDocument();
	});
});
