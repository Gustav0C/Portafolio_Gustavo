import CaseStudy, { caseMetadata } from "../CaseStudy";

const summary = "Una carta digital que conecta el celular del comensal con el panel de pedidos del restaurante.";
export const metadata = caseMetadata("Qilqa", summary);

export default function Qilqa() {
	return (
		<CaseStudy
			name="Qilqa"
			summary={summary}
			stack="Next.js · React · TypeScript · Tailwind CSS · Supabase"
			problem="Cuando cambia un precio, el restaurante necesita actualizar la carta sin volver a imprimir los códigos de cada mesa. En Qilqa, el negocio edita los platos desde su panel y el comensal abre la carta actualizada en el navegador, sin instalar una app ni crear una cuenta."
			screens={[
				{ label: "El panel", explanation: "El restaurante puede revisar qué pedidos entraron durante el turno, consultar el ticket promedio y ver qué platos tienen más salida.", width: 1917, height: 946, file: "Captura de pantalla 2026-12-14 003300.png", alt: "Panel del restaurante con comandas en vivo y rotación de carta", caption: "En el panel, el equipo consulta las comandas y administra la carta." },
				{ label: "La carta", explanation: "Desde la mesa, cada persona abre la carta en el navegador sin instalar una app. Puede filtrar por categoría y elegir qué pedir a su ritmo.", width: 1220, height: 2270, file: "Screenshot_20261214-004143_Chrome (1) (1).png", alt: "Carta móvil de Restaurante Galindo con platos, precios y botón Pedir", caption: "Al escanear el QR, el comensal puede buscar un plato, comparar precios y armar el pedido desde la mesa." },
				{ label: "El sitio", explanation: "Antes de crear una cuenta, el dueño del restaurante puede ver cómo funciona la carta digital, comparar planes y consultar las preguntas frecuentes.", width: 1916, height: 945, file: "Captura de pantalla 2026-12-14 003205.png", alt: "Presentación de Qilqa con una carta digital y su código QR", caption: "El sitio presenta la experiencia al restaurante antes de que configure su propia carta." },
			]}
			decisions={[
				["Una dirección estable", "El QR apunta a la dirección web de la carta, no a un archivo impreso. Next.js identifica el negocio y carga sus platos en el servidor. En el celular, React gestiona la búsqueda y la selección sin recargar la página."],
				["Dos formas de pedir", "Según la configuración del negocio, el pedido llega al panel como una comanda asociada a la mesa o se abre en WhatsApp como mensaje preparado. La segunda opción aprovecha un canal conocido, pero la conversación continúa fuera de Qilqa."],
			]}
		/>
	);
}
