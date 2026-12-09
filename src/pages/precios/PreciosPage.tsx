import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { CategoryCard } from "@/components/layout/CategoryCard"
import { SpotlightCard } from "@/components/motion/SpotlightCard"
import { pricingPictures } from "@/content/images"
import { pricing } from "@/content/pricing"
import { prototypeNotice } from "@/content/site"
import { gsap } from "@/lib/gsap"

export function PreciosPage() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const motion = gsap.matchMedia()

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-reveal]"), {
            y: 24,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: "top 82%",
              once: true,
            },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <article ref={root}>
      <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{pricing.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">{pricing.intro}</p>
      <ul data-reveal-group className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
        {pricing.packs.map((pack) => (
          <li key={pack.id} data-reveal>
            <SpotlightCard className="p-5">
              <p className="relative font-sans text-lg font-semibold text-brown-deep">
                {pack.heading}
              </p>
              <h2 className="relative mt-4 text-2xl">
                {pack.name}{" "}
                <span className="text-lg font-normal">({pack.valuedAt})</span>
              </h2>
              <p className="relative mt-3 text-lg leading-relaxed">{pack.includes}</p>
            </SpotlightCard>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-3xl">{pricing.basketsTitle}</h2>
      <ul
        data-reveal-group
        className="mt-6 grid items-start gap-4 lg:grid-cols-3"
      >
        {pricing.categories.map((category) => (
          <li key={category.id} data-reveal>
            <CategoryCard
              name={category.name}
              price={category.price}
              alt={category.alt}
              frame={category.frame}
              image={pricingPictures[category.id]}
              position={pricingPictures[category.id].position}
            />
          </li>
        ))}
      </ul>
      <p className="mt-8 font-sans text-sm text-brown-deep">{prototypeNotice}</p>
    </article>
  )
}
