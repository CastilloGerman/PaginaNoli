import almuerzo from "@/assets/images/almuerzo.webp"
import fartons from "@/assets/images/fartons.webp"
import heroPacks from "@/assets/images/hero-packs.webp"
import logo from "@/assets/images/logo.webp"
import paella from "@/assets/images/paella.webp"

export const images = {
  logo: {
    src: logo,
    width: 206,
    height: 147,
    alt: "Too Good To Waste",
  },
  hero: {
    src: heroPacks,
    width: 611,
    height: 450,
  },
} as const

export const pricingPictures = {
  arrocerias: {
    src: paella,
    width: 600,
    height: 600,
    position: "object-center",
  },
  hornos: {
    src: fartons,
    width: 800,
    height: 800,
    position: "object-center",
  },
  almuerzos: {
    src: almuerzo,
    width: 1000,
    height: 563,
    position: "object-[70%_55%]",
  },
} as const

export const frameClass = {
  landscape: "aspect-[16/10]",
  portrait: "aspect-[3/4]",
  detail: "aspect-square",
} as const

export const framePosition = {
  landscape: "object-[20%_84%]",
  portrait: "object-[86%_58%]",
  detail: "object-[50%_8%]",
} as const

export const frameOffset = {
  landscape: "",
  portrait: "lg:mt-10",
  detail: "lg:mt-4",
} as const

export type Frame = keyof typeof frameClass
