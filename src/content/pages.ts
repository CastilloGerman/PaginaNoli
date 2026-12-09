import { contact } from "@/content/site"

export const colaboradores = {
  title: "Juntos contra el desperdicio alimentario",
  intro:
    "¿Tienes un establecimiento gastronómico en Valencia? Transforma tus excedentes en nuevas oportunidades.",
  points: [
    {
      id: "ingresos",
      title: "Recupera ingresos",
      text: "Da una segunda oportunidad a tus excedentes.",
    },
    {
      id: "desperdicio",
      title: "Reduce el desperdicio",
      text: "Contribuye a un consumo más sostenible.",
    },
    {
      id: "visibilidad",
      title: "Gana visibilidad",
      text: "Llega a nuevos clientes locales y turistas.",
    },
  ],
  action: "Únete a nuestra red de colaboradores",
} as const

export const aplicacion = {
  title: "Valencia en tu bolsillo",
  intro:
    "Descubre, reserva y rescata tus cestas gastronómicas desde cualquier lugar.",
  points: [
    { id: "cerca", text: "Encuentra comercios cercanos." },
    { id: "reserva", text: "Reserva tus cestas favoritas." },
    { id: "avisos", text: "Recibe avisos de disponibilidad." },
  ],
  action: "Próximamente",
  brand: ["too good", "to waste"],
  nearby: "Cestas cerca de ti",
  baskets: [
    {
      id: "valenciana",
      label: "Cesta valenciana · 5 €",
      picture: "arrocerias",
      position: "object-center",
    },
    {
      id: "dulce",
      label: "Cesta dulce · 3 €",
      picture: "hornos",
      position: "object-[42%_72%]",
    },
  ],
} as const

export const contacto = {
  title: "¿Cómo podemos ayudarte?",
  intro:
    "¿Tienes dudas sobre nuestras cestas o quieres convertirte en colaborador? Ponte en contacto con nosotros.",
  lines: [contact.phone, contact.email],
  name: "Nombre",
  namePlaceholder: "Tu nombre",
  email: "Correo electrónico",
  emailPlaceholder: "Tu correo electrónico",
  motive: "Motivo de contacto",
  motives: [
    { id: "cestas", label: "Información sobre las cestas" },
    { id: "colaborador", label: "Convertirme en colaborador" },
  ],
  message: "Mensaje",
  messagePlaceholder: "Escribe tu mensaje...",
  action: "Enviar mensaje",
  sent: "Simulación de prototipo universitario · Sin envío real",
} as const

export const notFound = {
  title: "Página no encontrada",
  text: "Esa dirección no forma parte de este prototipo.",
  back: "Volver al inicio",
} as const
