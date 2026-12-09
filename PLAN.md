# Plan estructurado: Too Good To Waste

Prototipo universitario. Sitio estático en español, sin backend ni base de datos. Cada opción del menú es una vista con su propia URL. El destino de despliegue es Vercel.

Referencia de estilo: la landing a color. Los bocetos de Servicios y Precios aportan contenido y distribución; sus colores y tipografías no se copian.

## Cómo trabajar

- Una fase cada vez. Al cerrarla: `npm run build`, resumen de cambios y espera de aprobación antes de la siguiente.
- Primero maquetación estática, después animación.
- Los textos salen de este plan (copiados de las imágenes). No se inventan secciones ni frases.
- No se añaden dependencias fuera de la tabla de stack sin justificarlo.
- TypeScript estricto, sin `any`.
- Motion para estados, hover y transiciones de vista. GSAP solo para lo ligado al scroll. Nunca los dos sobre el mismo elemento.
- Componentes pequeños. Animaciones reutilizables en `components/motion/`.
- Un commit por tarea terminada, solo cuando se pida.

## Stack

| Necesidad | Herramienta |
| --- | --- |
| Base | Vite, React, TypeScript, Tailwind CSS |
| Rutas | React Router |
| Transiciones y hover | `motion/react` |
| Scroll suave | `lenis/react` |
| Scrollytelling | GSAP, `@gsap/react`, ScrollTrigger, SplitText |
| UI puntual | shadcn/ui y, si hace falta un bloque concreto, Magic UI o Aceternity |
| Lint | Oxlint (`npm run lint`), el que trae la plantilla actual de Vite en lugar de ESLint |
| Imágenes en build | `vite-plugin-image-optimizer` (comprime; no cambia de formato) |

Fuera de esta versión: `@use-gesture/react` (no hay arrastre ni zoom), React Three Fiber, OGL y Rive.

Los originales de foto se guardan en WebP. El plugin solo los comprime.

## Carpetas

```text
src/
  app/            router, layout, providers
  pages/          Home y una carpeta por vista
  components/
    ui/           shadcn y bloques copiados
    layout/       Navbar, Footer, PageTransition
    motion/       Reveal, SplitHeading, TiltCard, SpotlightCard
  content/        textos y datos en .ts tipados
  hooks/
  lib/
  assets/images/
  styles/
```

Los textos y las rutas de imagen viven en `content/`, separados de los componentes.

## Despliegue en Vercel

- Preset Vite. Build: `npm run build`. Salida: `dist`.
- `vercel.json` para que recargar una ruta interna no devuelva 404:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

- El repositorio se importa en Vercel al cerrar la fase de calidad. Hasta entonces el criterio de cada fase es que el build local pase.

## Sistema visual

La landing a color manda en todo el sitio.

| Token | Uso | Valor |
| --- | --- | --- |
| `bg` | Fondo de página | `#A8B879` |
| `panel` | Panel central y pie | `#F5EEDE` el panel; pie `#FFFFFF` |
| `brown` | Menú en píldora | `#A07C66` |
| `brown-deep` | Botones, tarjetas de cifras y texto blanco pequeño | `#6E4E3D` |
| `ink` | Títulos y cuerpo | `#5A1A11` |

`#A07C66` con texto blanco pequeño no llega a un contraste cómodo. Botones, cifras y cualquier texto blanco pequeño usan `brown-deep`. El menú puede quedarse en `#A07C66` porque el texto es más grande; si al medir sigue justo, se oscurece igual.

Tipografía:

- Títulos y cuerpo: Bree Serif.
- Menú y pie: Poppins.

Formas: panel central muy redondeado, menú y pie en píldora, logo dentro de un óvalo blanco que sobresale por la izquierda del menú.

## Layout común

1. Cabecera: logo y seis opciones. La opción activa sigue la ruta (píldora clara, como "Sobre nosotros" en la landing).
2. Panel central con el contenido de la vista.
3. Pie en píldora blanca: teléfono, correo y web como texto plano, más el botón "Too good to waste" que vuelve a `/`.

Contacto visible en todas las vistas, sin enlaces `tel:`, `mailto:` ni externos:

- `+34 657 897 609`
- `info@toogoodtowaste.es`
- `www.toogoodtowaste.es`

El boceto de Servicios y Precios muestra `+3465789709` (le falta un dígito). Se usa el número de la landing a color, que coincide con el dato ya cerrado en el plan original.

En el pie de todas las vistas: "Proyecto universitario. Datos de contacto, precios y cifras ficticios."

## Mapa del sitio

| Etiqueta | Ruta | Estado del diseño |
| --- | --- | --- |
| Sobre nosotros | `/` | Landing a color |
| Servicios | `/servicios` | Boceto: contenido y orden |
| Precios | `/precios` | Boceto: contenido y orden |
| Colaboradores | `/colaboradores` | Sin diseño |
| Contacto | `/contacto` | Sin diseño |
| Aplicación | `/aplicacion` | Sin diseño |

Vista 404 con el mismo layout y un enlace de vuelta al inicio.

### Sobre nosotros `/`

Orden:

1. Titular: "Descubre sabores locales. Evita el desperdicio. Deja huella"
2. Dos columnas. Texto a la izquierda, foto de los packs a la derecha.
3. Tres cifras en píldoras marrones.
4. Aviso junto a las cifras: "Cifras ilustrativas".

Texto, en este orden:

- Somos una plataforma que conecta a turistas y personas interesadas con comercios locales de Valencia para rescatar alimentos, descubrir sabores tradicionales y generar un impacto social positivo.
- Rescata alimentos de comercios locales de Valencia y disfruta de la gastronomía tradicional a precios reducidos.
- Cada compra ayuda a quienes más lo necesitan mediante una pequeña donación

Cifras:

| Valor | Etiqueta |
| --- | --- |
| 1.250 | Comidas salvadas |
| 625 € donados | |
| 85 | Comercios asociados |

Efectos (fase 3 y 4, no en la maquetación): titular por líneas, contadores, inclinación suave de la foto.

### Servicios `/servicios`

Orden:

1. Titular: "Rescata los sabores de Valencia"
2. Intro: "Nuestro servicio conecta a quienes quieren descubrir la gastronomía local con establecimientos de Valencia que ofrecen sus excedentes a precio reducido."
3. Pasos 01, 02 y 03.
4. Bloque "Cestas para descubrir": tres categorías.
5. Aviso: "Prototipo universitario · Cestas y precios ilustrativos. Disponibilidad y establecimientos por confirmar."

Pasos:

| N.º | Texto |
| --- | --- |
| 01 | Descubre los comercios locales y sus cestas disponibles. |
| 02 | Reserva una cesta gastronómica a precio reducido. |
| 03 | Recoge tu cesta en el establecimiento y contribuye a reducir el desperdicio alimentario. |

Categorías. Nombres y precios salen del boceto de Servicios. El teléfono del pie es ficticio (`+34 657 897 609`).

| Categoría | Precio |
| --- | --- |
| Restaurantes | 6,00 € · Precio de ejemplo |
| Panaderías | 3,50 € · Precio de ejemplo |
| Cafeterías | 4,00 € · Precio de ejemplo |

Efectos: en escritorio, los pasos se fijan y se resaltan con el scroll. Brillo en tarjetas solo con ratón fino. En móvil, lista normal con entrada suave.

### Precios `/precios`

Orden:

1. Titular: "Nuestros packs y precios"
2. Intro: "Ahorra hasta un 60 % rescatando excedentes de la gastronomía valenciana. Sin suscripciones ni gastos ocultos"
3. Tres packs.
4. Bloque "Cestas para descubrir" con los nombres largos de este boceto.
5. El mismo aviso de prototipo que en Servicios.

Packs:

| | Nombre | Precio | Incluye | Valorado en |
| --- | --- | --- | --- | --- |
| 01 | Pack Horno & Dulce | 2,99 € | bollería artesanal, fartons, pan del día o café en hornos y cafeterías | 7 € |
| 02 | Pack Menú Valenciano | 4,99 € | plato principal del día, arroces, fideuà o tapas variadas de restaurante | 12 € |
| 03 | Pack Huerta y Mercado | 6,99 € | cesta de productos frescos de temporada, frutas, verduras y charcutería local | 16 € |

Categorías de esta vista (nombres distintos a los de Servicios; se mantienen):

| Categoría | Precio |
| --- | --- |
| Restaurantes y Arrocerías | Desde 4,99 € · Antes 13,00 € |
| Hornos y Panaderías | Desde 2,99 € · Antes 7,50 € |
| Cafeterías y Almuerzos | Desde 3,50 € · Antes 8,50 € |

Efectos: entrada escalonada y elevación al pasar el mouse, solo con puntero fino.

### Vistas sin boceto

Comparten layout, cabecera y pie. Entrada simple.

| Ruta | Contenido |
| --- | --- |
| `/colaboradores` | Título "Colaboradores" y texto "Próximamente" |
| `/contacto` | Título "Contacto", teléfono y correo como texto, sin formulario |
| `/aplicacion` | Título "Aplicación" y texto "Próximamente" |

## Escritorio y móvil

Ancho de comprobación móvil: 375 px.

| Elemento | Escritorio | Móvil | Motivo |
| --- | --- | --- | --- |
| Menú | Seis botones visibles | Botón hamburguesa y panel lateral | Seis opciones no caben con un tamaño táctil cómodo |
| Portada | Texto y foto en dos columnas | Titular, foto y texto en una columna | La foto comunica el producto antes de hacer scroll |
| Cifras y tarjetas | Tres en fila | Apiladas | Mantener la lectura sin reducir la letra |
| Interacción | Efectos al pasar el mouse | Respuesta al toque | En pantallas táctiles no hay cursor |
| Pasos de Servicios | Sección fija | Lista con entrada suave | Evitar bloqueos y ahorrar batería |
| Pie | Una fila | Apilado | Leer el contacto sin reducir la letra |

Hover, inclinación, brillo y botones magnéticos solo con `(hover: hover) and (pointer: fine)`. Todo se puede usar con toque y teclado.

## Imágenes

Archivos que ya están en la carpeta del proyecto:

| Archivo actual | Uso |
| --- | --- |
| `logo.jpeg` | Logo (paella + wordmark). No tiene fondo transparente. Se recorta el óvalo y se usa así hasta tener SVG o PNG transparente. |
| `WhatsApp Image 2026-12-09 at 19.30.29.jpeg` | Foto principal de la landing (bolsa, paella y bollería). Pasa a `src/assets/images/hero-packs.webp`. |
| Resto de capturas | Referencia de boceto y de requisitos. No se publican en el sitio. |

No hay fotos propias de Restaurantes, Panaderías y Cafeterías. Hasta tenerlas, las tres tarjetas usan recortes de `hero-packs.webp`. Cada imagen lleva `width`, `height` y texto alternativo.

## Fases

### Fase 0 — base

Vite + React + TypeScript, Tailwind, alias `@/`, ESLint, shadcn/ui y el árbol de carpetas. Fuentes Bree Serif y Poppins. Tokens de color en el tema.

Listo cuando `npm run build` termina sin errores.

### Fase 1 — maquetación y navegación

Layout, navbar, footer, rutas, 404 y todas las secciones de este plan, sin animación. Contenido leído desde `content/`.

Listo cuando la landing, Servicios y Precios coinciden con este plan en escritorio, y la tabla móvil se cumple a 375 px.

### Fase 2 — fluidez

Lenis y GSAP comparten un solo bucle:

```tsx
const lenisRef = useRef<LenisRef>(null)

useEffect(() => {
  const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
  gsap.ticker.add(update)
  gsap.ticker.lagSmoothing(0)
  return () => gsap.ticker.remove(update)
}, [])
```

El scroll de Lenis llama a `ScrollTrigger.update`. Transiciones de vista con `AnimatePresence`. Al cambiar de ruta se reinicia el scroll y, con la vista nueva montada, se llama a `ScrollTrigger.refresh()`.

Si más adelante hay un morphing con `layoutId`, el modo es `popLayout` o `sync`. Con `wait` la vista anterior desaparece antes y la transformación no ocurre.

Listo cuando se navega de ida y vuelta sin saltos ni triggers duplicados.

### Fase 3 — scroll

- Servicios en escritorio: fijar los pasos 01 a 03 y resaltar cada uno al avanzar. En móvil, sin pin.
- Landing: titular por líneas con SplitText y contadores en las tres cifras.
- Tarjetas con entrada escalonada y parallax ligero en la foto principal.

Siempre `useGSAP` con `scope`, y `gsap.matchMedia()` para la versión móvil.

### Fase 4 — puntero

- Tarjetas con inclinación suave y brillo que sigue al cursor.
- Zoom leve de la imagen y aparición de título al pasar el mouse, donde el boceto lo permita sin tapar el precio.
- Botones magnéticos solo en las llamadas a la acción principales (el botón del pie y, si se añade, el acceso a Servicios o Precios).
- Subrayado animado en la navegación.

### Fase 5 — calidad y Vercel

- `prefers-reduced-motion`: sin Lenis, sin pin y sin parallax.
- Animar solo `transform` y `opacity`.
- Carga diferida de vistas e imágenes bajo el primer pantallazo, con dimensiones declaradas.
- Texto alternativo, foco visible, título por vista y metadatos para compartir.
- Objetivo Lighthouse móvil: 90 o más en rendimiento y accesibilidad.
- `vercel.json` con el rewrite de SPA e importación del repositorio en Vercel con el preset Vite.

## Qué queda fuera de esta versión

Formulario de contacto, cuentas, pagos, mapa de comercios, aplicación móvil real y cualquier enlace que abra el teléfono, el correo o una web externa.
