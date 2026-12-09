import { Leaf, TrendingUp, Users } from "lucide-react"
import { Link } from "react-router"
import { colaboradores } from "@/content/pages"

const icons = {
  ingresos: TrendingUp,
  desperdicio: Leaf,
  visibilidad: Users,
} as const

export function ColaboradoresPage() {
  return (
    <article>
      <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
        {colaboradores.title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">{colaboradores.intro}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-3">
        {colaboradores.points.map((point) => {
          const Icon = icons[point.id]
          return (
            <li key={point.id}>
              <Icon aria-hidden="true" className="text-bg" strokeWidth={1.75} />
              <h2 className="mt-3 text-2xl leading-tight">{point.title}</h2>
              <p className="mt-2 text-base leading-relaxed">{point.text}</p>
            </li>
          )
        })}
      </ul>
      <Link
        to="/contacto?motivo=colaborador"
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brown-deep px-6 text-center font-sans text-base font-medium text-white"
      >
        {colaboradores.action}
      </Link>
    </article>
  )
}
