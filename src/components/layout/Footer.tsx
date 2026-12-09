import { Globe, Mail, Phone } from "lucide-react"
import { Link } from "react-router"
import { Magnetic } from "@/components/motion/Magnetic"
import { brandButtonLabel, contact, footerNote } from "@/content/site"

const items = [
  { icon: Phone, text: contact.phone },
  { icon: Mail, text: contact.email },
  { icon: Globe, text: contact.web },
] as const

export function Footer() {
  return (
    <footer className="rounded-[1.75rem] bg-footer px-5 py-5 text-ink lg:rounded-full lg:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-col gap-3 font-sans text-sm lg:flex-row lg:items-center lg:gap-8">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.text} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-4 shrink-0 text-brown-deep" />
                <span>{item.text}</span>
              </li>
            )
          })}
        </ul>
        <Magnetic className="w-full lg:w-auto">
          <Link
            to="/"
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-brown-deep px-5 font-sans text-sm font-medium text-white lg:w-auto"
          >
            {brandButtonLabel}
          </Link>
        </Magnetic>
      </div>
      <p className="mt-4 font-sans text-xs leading-5 text-brown-deep">{footerNote}</p>
    </footer>
  )
}
