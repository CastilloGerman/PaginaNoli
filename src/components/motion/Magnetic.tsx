import { useRef, type PointerEvent, type ReactNode } from "react"
import { useFinePointer } from "@/hooks/useFinePointer"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { cn } from "@/lib/utils"

const limit = 8

type MagneticProps = {
  children: ReactNode
  className?: string
}

export function Magnetic({ children, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const active = fine && !reduced

  function move(event: PointerEvent<HTMLSpanElement>) {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const dx = Math.max(-limit, Math.min(limit, (event.clientX - (rect.left + rect.width / 2)) * 0.2))
    const dy = Math.max(-limit, Math.min(limit, (event.clientY - (rect.top + rect.height / 2)) * 0.2))
    node.style.transition = "transform 0s"
    node.style.transform = `translate(${dx}px, ${dy}px)`
  }

  function leave() {
    const node = ref.current
    if (!node) return
    node.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
    node.style.transform = ""
  }

  return (
    <span
      ref={ref}
      className={cn("inline-flex", className)}
      onPointerMove={active ? move : undefined}
      onPointerLeave={active ? leave : undefined}
    >
      {children}
    </span>
  )
}
