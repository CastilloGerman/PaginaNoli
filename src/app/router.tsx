import { createBrowserRouter } from "react-router"
import { SiteLayout } from "@/components/layout/SiteLayout"
import { HomePage } from "@/pages/home/HomePage"

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage />, handle: { title: "Too Good To Waste" } },
      {
        path: "servicios",
        handle: { title: "Servicios · Too Good To Waste" },
        lazy: async () => {
          const { ServiciosPage } = await import("@/pages/servicios/ServiciosPage")
          return { Component: ServiciosPage }
        },
      },
      {
        path: "precios",
        handle: { title: "Precios · Too Good To Waste" },
        lazy: async () => {
          const { PreciosPage } = await import("@/pages/precios/PreciosPage")
          return { Component: PreciosPage }
        },
      },
      {
        path: "colaboradores",
        handle: { title: "Colaboradores · Too Good To Waste" },
        lazy: async () => {
          const { ColaboradoresPage } = await import(
            "@/pages/colaboradores/ColaboradoresPage"
          )
          return { Component: ColaboradoresPage }
        },
      },
      {
        path: "contacto",
        handle: { title: "Contacto · Too Good To Waste" },
        lazy: async () => {
          const { ContactoPage } = await import("@/pages/contacto/ContactoPage")
          return { Component: ContactoPage }
        },
      },
      {
        path: "aplicacion",
        handle: { title: "Aplicación · Too Good To Waste" },
        lazy: async () => {
          const { AplicacionPage } = await import("@/pages/aplicacion/AplicacionPage")
          return { Component: AplicacionPage }
        },
      },
      {
        path: "pedir",
        handle: { title: "Pedir aquí · Too Good To Waste" },
        lazy: async () => {
          const { PedirPage } = await import("@/pages/pedir/PedirPage")
          return { Component: PedirPage }
        },
      },
      {
        path: "*",
        handle: { title: "Página no encontrada · Too Good To Waste" },
        lazy: async () => {
          const { NotFoundPage } = await import("@/pages/not-found/NotFoundPage")
          return { Component: NotFoundPage }
        },
      },
    ],
  },
])
