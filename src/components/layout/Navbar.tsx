import { useLenis } from "lenis/react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Menu, X } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { NavLink, useLocation } from "react-router"
import { Magnetic } from "@/components/motion/Magnetic"
import { images } from "@/content/images"
import { navItems } from "@/content/site"
import { cn } from "@/lib/utils"

function itemClass(isActive: boolean, sliding: boolean) {
  return cn(
    "group relative inline-flex min-h-11 items-center justify-center rounded-full px-3.5 font-sans text-sm font-medium",
    sliding
      ? isActive
        ? "text-ink"
        : "text-white"
      : isActive
        ? "bg-white text-ink"
        : "border border-white/85 text-white",
  )
}

function orderClass(isActive: boolean, sliding: boolean) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#c4a36a] px-4 font-sans text-sm font-semibold text-ink",
    sliding ? "shadow-[inset_0_0_0_1px_rgba(90,26,17,0.12)]" : "",
    isActive && "ring-2 ring-ink",
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktop, setDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches,
  )
  const panelId = useId()
  const lenis = useLenis()
  const location = useLocation()
  const reduceMotion = useReducedMotion() === true
  const homeLogo = location.pathname === "/" && !reduceMotion

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [lenis, open])

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)")
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <header className="flex items-center">
      <NavLink to="/" end className="relative z-10 shrink-0" aria-label="Inicio">
        <motion.span
          className="grid h-[4.8rem] w-[6.9rem] place-items-center overflow-hidden rounded-[50%] bg-[#f6f1e6] sm:h-[5.35rem] sm:w-[7.6rem]"
          animate={
            homeLogo
              ? { scale: [0.94, 1], rotate: [-3, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={images.logo.src}
            width={images.logo.width}
            height={images.logo.height}
            alt=""
            decoding="async"
            className="h-[90%] w-[90%] object-contain"
          />
        </motion.span>
      </NavLink>

      <div className="ml-[-1.35rem] flex min-h-14 min-w-0 flex-1 items-center rounded-full bg-brown py-2 pr-3 pl-8 sm:min-h-16 sm:pr-4 sm:pl-10">
        {desktop ? (
          <nav
            className="flex flex-1 flex-wrap items-center justify-end gap-x-1 gap-y-2"
            aria-label="Secciones"
          >
            {navItems.map((item) =>
              item.to === "/pedir" ? (
                <Magnetic key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => orderClass(isActive, true)}
                  >
                    {item.label}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </NavLink>
                </Magnetic>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => itemClass(isActive, true)}
                >
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", bounce: 0.18, duration: 0.45 }
                          }
                        />
                      ) : null}
                      {!isActive && !reduceMotion ? (
                        <span className="pointer-events-none absolute inset-x-3 bottom-1.5 z-10 h-px origin-left scale-x-0 bg-white/80 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>
        ) : null}

        <button
          type="button"
          className={cn(
            "ml-auto inline-flex size-11 items-center justify-center rounded-full text-white",
            desktop && "hidden",
          )}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" />
          <span className="sr-only">Abrir menú</span>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
          />
          <nav
            id={panelId}
            aria-label="Secciones"
            className="absolute inset-y-0 right-0 flex w-[min(100%,19rem)] flex-col gap-2 overflow-y-auto bg-brown-deep px-5 py-6"
          >
            <button
              type="button"
              className="mb-2 inline-flex size-11 items-center justify-center self-end rounded-full text-white"
              onClick={() => setOpen(false)}
            >
              <X aria-hidden="true" />
              <span className="sr-only">Cerrar menú</span>
            </button>
            {navItems.map((item) =>
              item.to === "/pedir" ? (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => orderClass(isActive, false)}
                >
                  {item.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </NavLink>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => itemClass(isActive, false)}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
