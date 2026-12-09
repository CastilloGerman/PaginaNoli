import { Link } from "react-router"
import { notFound } from "@/content/pages"

export function NotFoundPage() {
  return (
    <article>
      <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{notFound.title}</h1>
      <p className="mt-6 text-lg">{notFound.text}</p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-brown-deep px-5 font-sans text-sm font-medium text-white"
      >
        {notFound.back}
      </Link>
    </article>
  )
}
