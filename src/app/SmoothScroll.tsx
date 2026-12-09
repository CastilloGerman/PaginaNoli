import { ReactLenis, useLenis, type LenisRef } from "lenis/react"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

type SmoothScrollProps = {
  children: ReactNode
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return reduced
}

function LenisScrollTrigger() {
  const onScroll = useCallback(() => {
    ScrollTrigger.update()
  }, [])

  useLenis(onScroll, [])

  return null
}

function LenisRoot({ children }: SmoothScrollProps) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  return (
    <ReactLenis root autoRaf={false} options={{ autoRaf: false }} ref={lenisRef}>
      <LenisScrollTrigger />
      {children}
    </ReactLenis>
  )
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reduced = useReducedMotion()

  useEffect(() => {
    history.scrollRestoration = "manual"
  }, [])

  if (reduced) return children

  return <LenisRoot>{children}</LenisRoot>
}
