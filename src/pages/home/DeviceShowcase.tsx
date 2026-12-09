import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { home } from "@/content/home"
import { images } from "@/content/images"
import { gsap } from "@/lib/gsap"

function MiniSite() {
  return (
    <div className="h-full overflow-hidden bg-bg p-1.5">
      <div className="flex h-full flex-col overflow-hidden rounded-[0.6rem] bg-panel p-2">
        <div className="flex items-center">
          <img
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt=""
            className="z-10 h-7 w-10 shrink-0 rounded-[50%] bg-[#f6f1e6] object-contain"
          />
          <div className="-ml-2 h-4 flex-1 rounded-full bg-brown" />
        </div>
        <p className="mt-2 line-clamp-3 text-[10px] leading-tight text-ink">{home.title}</p>
        <img
          src={images.hero.src}
          width={images.hero.width}
          height={images.hero.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="mt-2 h-16 w-full rounded-md object-cover"
        />
        <p className="mt-2 line-clamp-4 text-[8px] leading-snug text-ink">{home.paragraphs[0]}</p>
      </div>
    </div>
  )
}

export function DeviceShowcase() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const motion = gsap.matchMedia()

      motion.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const trigger = "[data-devices]"
          const scroll = {
            trigger,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }

          gsap.to("[data-device='laptop']", { y: 28, ease: "none", scrollTrigger: scroll })
          gsap.to("[data-device='tablet']", { y: -42, ease: "none", scrollTrigger: scroll })
          gsap.to("[data-device='phone']", { y: -72, ease: "none", scrollTrigger: scroll })
        },
      )
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      data-devices
      aria-label="Vista previa de Too Good To Waste en un ordenador, una tablet y un móvil."
      className="relative mt-16 overflow-x-clip"
    >
      <div aria-hidden="true" className="relative mx-auto max-w-4xl lg:h-[34rem]">
        <div
          data-device="laptop"
          className="relative z-10 mx-auto w-full max-w-[34rem] lg:absolute lg:top-8 lg:left-1/2 lg:ml-[-17rem]"
        >
          <div className="overflow-hidden rounded-t-2xl border-[6px] border-ink bg-ink shadow-[0_22px_40px_-28px_rgba(90,26,17,0.7)]">
            <div className="h-[13.5rem] sm:h-[16rem]">
              <MiniSite />
            </div>
          </div>
          <div className="h-3 rounded-b-xl bg-brown-deep" />
          <div className="mx-auto h-1.5 w-24 rounded-b-md bg-ink" />
        </div>

        <div
          data-device="tablet"
          className="relative z-20 mx-auto mt-8 w-[15rem] max-w-full lg:absolute lg:top-16 lg:left-0 lg:mt-0"
        >
          <div className="overflow-hidden rounded-[1.6rem] border-[8px] border-brown-deep bg-brown-deep shadow-[0_18px_36px_-24px_rgba(90,26,17,0.65)]">
            <div className="h-[18rem]">
              <MiniSite />
            </div>
          </div>
        </div>

        <div
          data-device="phone"
          className="relative z-30 mx-auto mt-8 w-[10.5rem] max-w-full lg:absolute lg:top-28 lg:right-0 lg:mt-0"
        >
          <div className="overflow-hidden rounded-[1.5rem] border-[6px] border-ink bg-ink shadow-[0_18px_32px_-20px_rgba(90,26,17,0.7)]">
            <div className="h-[18rem]">
              <MiniSite />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
