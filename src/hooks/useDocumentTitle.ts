import { useEffect } from "react"
import { useMatches } from "react-router"

function readTitle(handle: unknown) {
  if (
    typeof handle === "object" &&
    handle !== null &&
    "title" in handle &&
    typeof handle.title === "string"
  ) {
    return handle.title
  }

  return null
}

export function useDocumentTitle() {
  const matches = useMatches()

  useEffect(() => {
    const titled = matches.findLast((match) => readTitle(match.handle))
    document.title = readTitle(titled?.handle) ?? "Too Good To Waste"
  }, [matches])
}
