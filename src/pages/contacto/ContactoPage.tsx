import { useState, type FormEvent } from "react"
import { useSearchParams } from "react-router"
import { contacto } from "@/content/pages"

const fieldClass =
  "w-full rounded-xl border border-brown/40 bg-white px-3 py-2.5 font-sans text-sm text-ink"

export function ContactoPage() {
  const [params] = useSearchParams()
  const [motive, setMotive] = useState(
    params.get("motivo") === "colaborador" ? "colaborador" : "cestas",
  )
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <article>
      <h1 className="max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
        {contacto.title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">{contacto.intro}</p>
      <ul className="mt-4 space-y-1 font-sans text-base text-brown-deep">
        {contacto.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <form className="mt-8 max-w-3xl" onSubmit={onSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block font-sans text-sm font-medium text-brown-deep">
            {contacto.name}
            <input
              name="nombre"
              required
              autoComplete="name"
              placeholder={contacto.namePlaceholder}
              className={`${fieldClass} mt-2`}
              onChange={() => setSent(false)}
            />
          </label>
          <label className="block font-sans text-sm font-medium text-brown-deep">
            {contacto.email}
            <input
              name="correo"
              type="email"
              required
              autoComplete="email"
              placeholder={contacto.emailPlaceholder}
              className={`${fieldClass} mt-2`}
              onChange={() => setSent(false)}
            />
          </label>
        </div>
        <label className="mt-4 block font-sans text-sm font-medium text-brown-deep">
          {contacto.motive}
          <select
            name="motivo"
            value={motive}
            className={`${fieldClass} mt-2`}
            onChange={(event) => {
              setMotive(event.target.value)
              setSent(false)
            }}
          >
            {contacto.motives.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="mt-4 block font-sans text-sm font-medium text-brown-deep">
          {contacto.message}
          <textarea
            name="mensaje"
            required
            rows={4}
            placeholder={contacto.messagePlaceholder}
            className={`${fieldClass} mt-2 resize-y`}
            onChange={() => setSent(false)}
          />
        </label>
        <button
          type="submit"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brown-deep px-6 font-sans text-base font-medium text-white"
        >
          {contacto.action}
        </button>
        {sent ? (
          <p className="mt-4 font-sans text-sm text-brown-deep" role="status">
            {contacto.sent}
          </p>
        ) : null}
      </form>
    </article>
  )
}
