import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { PageTransition } from "@/components/layout/PageTransition"
import { useDocumentTitle } from "@/hooks/useDocumentTitle"

export function SiteLayout() {
  useDocumentTitle()

  return (
    <div className="relative min-h-svh bg-bg text-ink">
      <a
        href="#contenido"
        className="absolute top-3 left-3 z-50 -translate-y-[150%] rounded-full bg-panel px-4 py-2 font-sans text-sm text-ink focus-visible:translate-y-0"
      >
        Saltar al contenido
      </a>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-3 py-4 sm:px-5 sm:py-6">
        <Navbar />
        <main
          id="contenido"
          tabIndex={-1}
          className="relative rounded-[1.75rem] bg-panel px-5 py-8 sm:rounded-[2rem] sm:px-8 sm:py-10 lg:px-12 lg:py-12"
        >
          <PageTransition />
        </main>
        <Footer />
      </div>
    </div>
  )
}
