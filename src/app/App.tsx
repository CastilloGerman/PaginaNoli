import { RouterProvider } from "react-router"
import { router } from "@/app/router"
import { SmoothScroll } from "@/app/SmoothScroll"

export function App() {
  return (
    <SmoothScroll>
      <RouterProvider router={router} />
    </SmoothScroll>
  )
}
