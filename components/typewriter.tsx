"use client"

import { useEffect, useState } from "react"

type TypewriterProps = {
  text: string
  /** Whether typing should run. */
  start: boolean
  speed?: number
  className?: string
  onDone?: () => void
}

/**
 * Reveals `text` one character at a time once `start` is true.
 * A blinking caret shows while typing.
 */
export function Typewriter({ text, start, speed = 32, className = "", onDone }: TypewriterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    if (count >= text.length) {
      onDone?.()
      return
    }
    const t = setTimeout(() => setCount((c) => c + 1), speed)
    return () => clearTimeout(t)
  }, [start, count, text.length, speed, onDone])

  const done = count >= text.length

  return (
    <span className={className}>
      {text.slice(0, count)}
      {start && !done && (
        <span className="ml-0.5 inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-current align-middle" />
      )}
    </span>
  )
}
