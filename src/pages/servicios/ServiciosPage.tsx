import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { services } from "@/content/services"
import { gsap } from "@/lib/gsap"

export function ServiciosPage() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const motion = gsap.matchMedia()

      motion.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const steps = gsap.utils.toArray<HTMLElement>("[data-step]")
          const numbers = steps.map(
            (step) => step.querySelector<HTMLElement>("[data-step-number]"),
          )
          const firstNumber = numbers[0]
          if (!firstNumber) return

          gsap.set(steps, { opacity: 0.72 })
          gsap.set(steps[0], { opacity: 1 })
          gsap.set(firstNumber, { scale: 1.14 })

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-steps]",
              start: "top 18%",
              end: "+=160%",
              pin: true,
              scrub: 0.45,
              anticipatePin: 1,
            },
          })

          steps.forEach((_, index) => {
            const currentNumber = numbers[index]
            const nextNumber = numbers[index + 1]
            const nextStep = steps[index + 1]
            if (!currentNumber || !nextNumber || !nextStep) return

            timeline
              .to(steps[index], { opacity: 0.72, duration: 1 }, index)
              .to(currentNumber, { scale: 1, duration: 1 }, index)
              .to(nextStep, { opacity: 1, duration: 1 }, index)
              .to(nextNumber, { scale: 1.14, duration: 1 }, index)
          })
        },
      )

      motion.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from("[data-step]", {
            y: 18,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "[data-steps]",
              start: "top 85%",
              once: true,
            },
          })
        },
      )

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-context] [data-reveal]", {
          y: 24,
          duration: 0.7,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-context]",
            start: "top 82%",
            once: true,
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <article ref={root}>
      <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{services.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">{services.intro}</p>
      <div
        data-steps
        className="mt-8 grid items-stretch gap-4 lg:grid-cols-[minmax(14rem,0.72fr)_minmax(0,2.3fr)]"
      >
        <aside className="rounded-2xl bg-brown-deep p-5 text-white">
          <p className="font-sans text-sm font-semibold tracking-wide uppercase">
            {services.missionLabel}
          </p>
          <p className="mt-3 text-lg leading-relaxed">{services.mission}</p>
        </aside>
        <ol className="grid gap-4 lg:grid-cols-3">
          {services.steps.map((step) => (
            <li
              key={step.id}
              data-step
              className="rounded-2xl border border-brown/40 bg-panel p-5"
            >
              <p
                data-step-number
                className="origin-left font-sans text-3xl font-semibold text-brown-deep"
              >
                {step.number}
              </p>
              <p className="mt-3 text-lg leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <section data-context className="mt-12 grid gap-4 lg:grid-cols-2">
        <article data-reveal className="rounded-2xl border border-brown/40 p-5">
          <h2 className="text-2xl">{services.whyTitle}</h2>
          <p className="mt-3 text-lg leading-relaxed">{services.why}</p>
        </article>
        <article data-reveal className="rounded-2xl border border-brown/40 p-5">
          <h2 className="text-2xl">{services.howTitle}</h2>
          <p className="mt-3 text-lg leading-relaxed">{services.how}</p>
        </article>
      </section>
      <p className="mt-8 font-sans text-sm text-brown-deep">{services.notice}</p>
    </article>
  )
}
