import { useState, type ReactNode } from "react"
import { Bell, House, MapPin, ShoppingBag, User } from "lucide-react"
import { pricingPictures } from "@/content/images"
import { aplicacion } from "@/content/pages"
import { simulationNotice } from "@/content/site"

const pointIcons = {
  cerca: MapPin,
  reserva: ShoppingBag,
  avisos: Bell,
} as const

function StoreBadge({
  name,
  pressed,
  onPress,
  children,
}: {
  name: string
  pressed: boolean
  onPress: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPress}
      className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-ink px-3 py-1.5 text-left text-white"
    >
      {children}
      <span className="font-sans leading-tight">
        <span className="block text-[10px] tracking-wide uppercase">Próximamente en</span>
        <span className="block text-sm font-semibold">{name}</span>
      </span>
    </button>
  )
}

export function AplicacionPage() {
  const [store, setStore] = useState<string | null>(null)

  return (
    <article className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.8fr)]">
      <div>
        <h1 className="max-w-xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
          {aplicacion.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">{aplicacion.intro}</p>
        <ul className="mt-6 space-y-3">
          {aplicacion.points.map((point) => {
            const Icon = pointIcons[point.id]
            return (
              <li key={point.id} className="flex items-start gap-3 text-lg leading-relaxed">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-brown-deep" />
                <span>{point.text}</span>
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          aria-disabled="true"
          className="mt-8 inline-flex min-h-12 w-full cursor-default items-center justify-center rounded-full bg-brown-deep px-6 font-sans text-base font-medium text-white"
        >
          {aplicacion.action}
        </button>
        <div className="mt-4 flex flex-wrap gap-3">
          <StoreBadge
            name="App Store"
            pressed={store === "App Store"}
            onPress={() => setStore("App Store")}
          >
            <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
              <path
                fill="currentColor"
                d="M16.37 12.72c-.03-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.35 2.88 2.31 1.16-.05 1.59-.74 2.99-.74 1.4 0 1.79.74 3.01.72 1.24-.02 2.03-1.13 2.79-2.24.88-1.28 1.24-2.52 1.26-2.58-.03-.01-2.42-.93-2.46-3.75zM14.6 6.3c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.1 1.77-.96 2.81 1.02.08 2.07-.52 2.7-1.27z"
              />
            </svg>
          </StoreBadge>
          <StoreBadge
            name="Google Play"
            pressed={store === "Google Play"}
            onPress={() => setStore("Google Play")}
          >
            <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
              <path fill="#34A853" d="M12.5 11.2 3.2 21.4c.3.4.8.6 1.3.6.3 0 .6-.1.9-.2l9.2-5.3z" />
              <path fill="#FBBC04" d="M19.8 10.4 16.2 8.3 12.5 12l3.7 3.7 3.6-2.1c.8-.4.8-1.6 0-2.2z" />
              <path fill="#EA4335" d="m3.2 2.6 9.3 9.4 3.7-3.7L5.4 2.2c-.3-.2-.6-.2-.9-.2-.5 0-1 .2-1.3.6z" />
              <path fill="#4285F4" d="M3.2 2.6v18.8l9.3-9.2z" />
            </svg>
          </StoreBadge>
        </div>
        {store ? (
          <p className="mt-4 font-sans text-sm text-brown-deep" role="status">
            {simulationNotice}
          </p>
        ) : null}
      </div>
      <div className="mx-auto w-full max-w-[17rem] rounded-[2rem] border-[6px] border-ink bg-[#e4edcf] px-3 pt-4 pb-3">
        <p className="text-center font-sans text-sm leading-tight font-semibold">
          {aplicacion.brand.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-4 font-sans text-sm font-medium">{aplicacion.nearby}</p>
        <ul className="mt-3 space-y-3">
          {aplicacion.baskets.map((basket) => {
            const picture = pricingPictures[basket.picture]
            return (
              <li key={basket.id} className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={picture.src}
                  width={picture.width}
                  height={picture.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`h-36 w-full object-cover ${basket.position}`}
                />
                <p className="px-3 py-2 font-sans text-sm">{basket.label}</p>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex items-center justify-between px-2 text-ink" aria-hidden="true">
          <House className="size-4" />
          <MapPin className="size-4" />
          <ShoppingBag className="size-4" />
          <User className="size-4" />
        </div>
      </div>
    </article>
  )
}
