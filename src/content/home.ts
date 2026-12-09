export const home = {
  title: "Descubre sabores locales. Evita el desperdicio. Deja huella",
  paragraphs: [
    "Somos una plataforma que conecta a turistas y personas interesadas con comercios locales de Valencia para rescatar alimentos, descubrir sabores tradicionales y generar un impacto social positivo.",
    "Rescata alimentos de comercios locales de Valencia y disfruta de la gastronomía tradicional a precios reducidos.",
    "Cada compra ayuda a quienes más lo necesitan mediante una pequeña donación",
  ],
  stats: [
    { id: "meals", value: 1250, label: "Comidas salvadas" },
    { id: "donated", value: 625, label: "" },
    { id: "shops", value: 85, label: "Comercios asociados" },
  ],
  statsNote: "Cifras ilustrativas",
  heroAlt:
    "Cestas Too Good To Waste con paella y bollería sobre una mesa de madera.",
} as const

function formatThousands(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export function formatStat(id: string, value: number) {
  const rounded = formatThousands(value)
  if (id === "donated") return `${rounded} € donados`
  return rounded
}
