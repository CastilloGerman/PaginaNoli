import { useLenis } from "lenis/react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect } from "react"
import { useLocation, useOutlet } from "react-router"
import { ScrollTrigger } from "@/lib/gsap"

export function PageTransition() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduceMotion = useReducedMotion() === true
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) {
      lenis.reset()
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [lenis, location.pathname])

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: reduceMotion
            ? { duration: 0 }
            : { duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
        }}
        exit={{
          opacity: 0,
          transition: { duration: reduceMotion ? 0 : 0.16 },
        }}
        onAnimationComplete={() => {
          ScrollTrigger.refresh()
        }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  )
}
