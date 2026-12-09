import { useState } from "react"
import { pedir } from "@/content/pedir"
import { pricing } from "@/content/pricing"
import { prototypeNotice } from "@/content/site"
import { cn } from "@/lib/utils"

export function PedirPage() {
  const [packId, setPackId] = useState<string | null>(null)
  const [slot, setSlot] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const pack = pricing.packs.find((item) => item.id === packId)

  function choosePack(id: string) {
    setPackId(id)
    setDone(false)
  }

  function chooseSlot(value: string) {
    setSlot(value)
    setDone(false)
  }

  return (
    <article>
      <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{pedir.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">{pedir.intro}</p>
      <ul className="mt-8 grid gap-4 lg:grid-cols-3">
        {pricing.packs.map((item) => {
          const selected = item.id === packId
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => choosePack(item.id)}
                className={cn(
                  "h-full w-full rounded-2xl border border-brown/40 p-5 text-left",
                  selected && "ring-2 ring-brown-deep",
                )}
              >
                <p className="font-sans text-lg font-semibold text-brown-deep">{item.heading}</p>
                <h2 className="mt-3 text-2xl">{item.name}</h2>
                <p className="mt-2 font-sans text-sm text-brown-deep">({item.valuedAt})</p>
                <p className="mt-3 text-base leading-relaxed">{item.includes}</p>
              </button>
            </li>
          )
        })}
      </ul>
      {pack ? (
        <fieldset className="mt-8">
          <legend className="text-2xl">
            {pedir.pickupLabel}
            <span className="mt-1 block font-sans text-sm font-normal text-brown-deep">
              {pedir.pickupNote}
            </span>
          </legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {pedir.slots.map((value) => {
              const selected = value === slot
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => chooseSlot(value)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border border-brown/40 px-4 font-sans text-sm",
                    selected && "bg-brown-deep text-white",
                  )}
                >
                  {value}
                </button>
              )
            })}
          </div>
        </fieldset>
      ) : null}
      <button
        type="button"
        disabled={!pack || !slot}
        onClick={() => setDone(true)}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brown-deep px-6 font-sans text-base font-medium text-white disabled:opacity-50 sm:w-auto"
      >
        {pedir.action}
      </button>
      {done && pack && slot ? (
        <div className="mt-6 max-w-xl rounded-2xl bg-brown-deep px-5 py-4 text-white" role="status">
          <p className="font-sans text-sm font-semibold">{pedir.resultTitle}</p>
          <p className="mt-2 text-2xl">{pack.name}</p>
          <p className="font-sans">{pack.heading}</p>
          <p className="font-sans">
            {pedir.pickupLabel}: {slot}
          </p>
          <p className="mt-3 font-sans text-sm">{pedir.resultNote}</p>
        </div>
      ) : null}
      <p className="mt-8 font-sans text-sm text-brown-deep">{prototypeNotice}</p>
    </article>
  )
}
