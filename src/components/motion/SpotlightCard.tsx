import { useRef, type PointerEvent, type ReactNode } from "react"
import { useFinePointer } from "@/hooks/useFinePointer"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { cn } from "@/lib/utils"

type SpotlightCardProps = {
  children: ReactNode
  className?: string
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const spotRef = useRef<HTMLSpanElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const tilt = fine && !reduced

  function move(event: PointerEvent<HTMLElement>) {
    const spot = spotRef.current
    const card = cardRef.current
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    if (spot) {
      spot.style.background = `radial-gradient(220px circle at ${x}px ${y}px, rgba(160, 124, 102, 0.2), transparent 68%)`
    }
    if (!tilt || !card) return
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5
    const rotY = Math.max(-3, Math.min(3, px * 6))
    const rotX = Math.max(-3, Math.min(3, -py * 6))
    card.style.transition = "transform 0s"
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`
  }

  function leave() {
    const card = cardRef.current
    if (!card) return
    card.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
    card.style.transform = ""
  }

  return (
    <article
      ref={cardRef}
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border border-brown/40 p-4",
        fine && "hover:shadow-[0_18px_32px_-20px_rgba(90,26,17,0.55)]",
        className,
      )}
      onPointerMove={fine ? move : undefined}
      onPointerLeave={tilt ? leave : undefined}
    >
      {children}
      {fine ? (
        <span
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : null}
    </article>
  )
}
