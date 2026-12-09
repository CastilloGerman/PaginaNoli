import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { formatStat, home } from "@/content/home"
import { images } from "@/content/images"
import { useFinePointer } from "@/hooks/useFinePointer"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { gsap, SplitText } from "@/lib/gsap"
import { DeviceShowcase } from "@/pages/home/DeviceShowcase"
import { cn } from "@/lib/utils"

export function HomePage() {
  const root = useRef<HTMLElement>(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const zoom = fine && !reduced

  useGSAP(
    () => {
      const scope = root.current
      if (!scope) return

      const motion = gsap.matchMedia()

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = scope.querySelector<HTMLElement>("[data-split]")
        let split: SplitText | null = null
        let cancelled = false

        void document.fonts.ready.then(() => {
          if (cancelled || !heading) return
          split = SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            aria: "auto",
          })
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
          })
        })

        gsap.from("[data-paragraph]", {
          y: 18,
          opacity: 0.35,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-copy]",
            start: "top 85%",
            once: true,
          },
        })

        scope.querySelectorAll<HTMLElement>("[data-counter]").forEach((node) => {
          const id = node.dataset.counter
          const end = Number(node.dataset.value)
          if (!id || Number.isNaN(end)) return

          const proxy = { value: 0 }
          gsap.to(proxy, {
            value: end,
            duration: 1.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              node.textContent = formatStat(id, proxy.value)
            },
          })
        })

        return () => {
          cancelled = true
          split?.revert()
        }
      })

      motion.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to("[data-hero]", {
            y: 46,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-stage]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          })
          gsap.to("[data-copy]", {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-stage]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          })
        },
      )
    },
    { scope: root },
  )

  return (
    <article ref={root}>
      <div
        data-stage
        className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-10 lg:gap-y-8"
      >
        <h1
          data-split
          className="order-1 text-3xl leading-[1.15] sm:text-4xl lg:order-none lg:col-span-2 lg:text-5xl"
        >
          {home.title}
        </h1>
        <div
          data-hero
          className="order-2 overflow-hidden rounded-[1.5rem] lg:order-none lg:col-start-2 lg:row-start-2"
        >
          <img
            src={images.hero.src}
            width={images.hero.width}
            height={images.hero.height}
            alt={home.heroAlt}
            decoding="async"
            fetchPriority="high"
            className={cn(
              "aspect-[4/3] w-full object-cover",
              zoom && "transition-transform duration-500 hover:scale-[1.04]",
            )}
          />
        </div>
        <div
          data-copy
          className="order-3 space-y-4 text-lg leading-relaxed lg:order-none lg:col-start-1 lg:row-start-2"
        >
          {home.paragraphs.map((paragraph) => (
            <p key={paragraph} data-paragraph>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-3">
        {home.stats.map((stat) => (
          <li
            key={stat.id}
            className="rounded-2xl bg-brown-deep px-4 py-3 text-center font-sans text-white"
          >
            <p className="text-lg font-semibold">
              <span data-counter={stat.id} data-value={stat.value}>
                {formatStat(stat.id, stat.value)}
              </span>
            </p>
            {stat.label ? <p className="text-sm">{stat.label}</p> : null}
          </li>
        ))}
      </ul>
      <p className="mt-3 font-sans text-sm text-brown-deep">{home.statsNote}</p>
      <DeviceShowcase />
    </article>
  )
}
