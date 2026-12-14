import { mikuiImages } from "../images";
import CaseStudy, { caseMetadata } from "../CaseStudy";

const summary = "Del primer antojo a la mesa: una app para descubrir restaurantes locales y sumar puntos con cada visita.";
export const metadata = caseMetadata("Mikui", summary);

export default function Mikui() {
	return (
		<CaseStudy
			name="Mikui"
			summary={summary}
			stack="React Native · Expo Router · TypeScript · Supabase"
			problem="Encontrar un plato tentador es apenas el comienzo. ¿Dónde queda el local? ¿Cómo llego? ¿Qué gano si vuelvo? Mikui reúne esas respuestas en un recorrido que termina en el restaurante: al escanear su QR, la visita se convierte en puntos."
			screens={[
				{ label: "Inicio", explanation: "La búsqueda empieza con una pregunta: ¿qué se te antoja hoy? Podés explorar las sugerencias o buscar un negocio por su nombre.", ...mikuiImages[0], alt: "Inicio con nivel Oro y restaurantes recomendados", caption: "Las recomendaciones comparten espacio con el saldo de puntos y el reto del día." },
				{ label: "El restaurante", explanation: "Para elegir dónde comer, tocá un marcador y explorá la propuesta del local. Si no te convence, cerrá la ficha y seguí buscando en la misma zona.", ...mikuiImages[1], alt: "Ficha de Roca Steak House sobre el mapa", caption: "La ficha muestra fotos, dirección y horario sin perder de vista el barrio." },
				{ label: "La ruta", explanation: "Una vez elegido el restaurante, trazá el recorrido desde tu ubicación. Podés abrir las indicaciones en Google Maps o Waze para continuar el viaje.", ...mikuiImages[2], alt: "Ruta al restaurante con tiempos en auto y a pie", caption: "Antes de salir, la persona puede comparar el trayecto a pie y en auto." },
				{ label: "Cafeterías", explanation: "Si buscás un café, acotá los resultados a las cafeterías de la zona y tocá un local para ver qué ofrece y cuántos puntos suma la visita.", ...mikuiImages[3], alt: "Mapa filtrado por cafeterías con un local seleccionado", caption: "El filtro de cafeterías permite explorar una categoría sin salir del mapa." },
				{ label: "Tienda", explanation: "Después de la visita, consultá los puntos que acumulaste y explorá los beneficios disponibles en el club de recompensas.", ...mikuiImages[4], alt: "Tienda con buscador, categorías y restaurantes destacados", caption: "La tienda reúne el club de recompensas y un catálogo de negocios por categoría." },
			]}
			decisions={[
				["Un mapa, dos capas", "Leaflet dibuja el mapa dentro de una WebView. React Native se ocupa de los filtros y las fichas. Así, los controles se comportan como el resto de la app, pero cada selección debe mantenerse sincronizada con el marcador del mapa."],
				["Dónde se suman los puntos", "La app lee el QR y envía la visita al servidor. El servidor registra la operación y devuelve los puntos obtenidos y el saldo. De esa forma, el historial y la pantalla de inicio parten del mismo registro."],
			]}
		/>
	);
}
