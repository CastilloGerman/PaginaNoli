import {
  frameClass,
  frameOffset,
  framePosition,
  images,
  type Frame,
} from "@/content/images"
import { SpotlightCard } from "@/components/motion/SpotlightCard"
import { useFinePointer } from "@/hooks/useFinePointer"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { cn } from "@/lib/utils"

type CardImage = {
  src: string
  width: number
  height: number
}

type CategoryCardProps = {
  name: string
  price: string
  alt: string
  frame: Frame
  image?: CardImage
  position?: string
}

export function CategoryCard({
  name,
  price,
  alt,
  frame,
  image = images.hero,
  position,
}: CategoryCardProps) {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const zoom = fine && !reduced

  return (
    <SpotlightCard className={frameOffset[frame]}>
      <div className="overflow-hidden rounded-xl">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "w-full object-cover",
            frameClass[frame],
            position ?? framePosition[frame],
            zoom && "transition-transform duration-500 group-hover:scale-[1.04]",
          )}
        />
      </div>
      <h3 className="relative mt-4 text-2xl">{name}</h3>
      <p className="relative mt-1 font-sans text-sm text-brown-deep">{price}</p>
    </SpotlightCard>
  )
}