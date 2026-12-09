export const pricing = {
  title: "Nuestros packs y precios",
  intro:
    "Ahorra hasta un 60 % rescatando excedentes de la gastronomía valenciana. Sin suscripciones ni gastos ocultos",
  packs: [
    {
      id: "horno",
      heading: "01 Pack: 2,99 €",
      name: "Pack Horno & Dulce",
      valuedAt: "Valorado en 7 €",
      includes:
        "Incluye bollería artesanal, fartons, pan del día o café en hornos y cafeterías.",
    },
    {
      id: "menu",
      heading: "02 Pack: 4,99 €",
      name: "Pack Menú Valenciano",
      valuedAt: "Valorado en 12 €",
      includes:
        "Incluye plato principal del día, arroces, fideuà o tapas variadas de restaurante.",
    },
    {
      id: "huerta",
      heading: "03 Pack: 6,99 €",
      name: "Pack Huerta y Mercado",
      valuedAt: "Valorado en 16 €",
      includes:
        "Incluye cesta de productos frescos de temporada, frutas, verduras y charcutería local.",
    },
  ],
  basketsTitle: "Cestas para descubrir",
  categories: [
    {
      id: "arrocerias",
      name: "Restaurantes y Arrocerías",
      price: "Desde 4,99 € · Antes 13,00 €",
      frame: "landscape",
      alt: "Paella valenciana, imagen de ejemplo de restaurantes y arrocerías.",
    },
    {
      id: "hornos",
      name: "Hornos y Panaderías",
      price: "Desde 2,99 € · Antes 7,50 €",
      frame: "portrait",
      alt: "Fartons, imagen de ejemplo de hornos y panaderías.",
    },
    {
      id: "almuerzos",
      name: "Cafeterías y Almuerzos",
      price: "Desde 3,50 € · Antes 8,50 €",
      frame: "detail",
      alt: "Almuerzo valenciano con bocadillo, café y olivas, imagen de ejemplo de cafeterías y almuerzos.",
    },
  ],
} as const
