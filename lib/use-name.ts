"use client"

import { useEffect, useState } from "react"

/**
 * Reads the birthday person's name from the `?name=` URL parameter.
 * Falls back to an empty string, which callers render as just "Happy Birthday".
 */
export function useName(): string {
  const [name, setName] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const raw = params.get("name")?.trim()
    if (raw) {
      // Capitalize first letter for a polished look.
      setName(raw.charAt(0).toUpperCase() + raw.slice(1))
    }
  }, [])

  return name
}
