"use client"

import { seededArray } from "@/lib/random"

type StarfieldProps = {
  count?: number
  seed?: number
  className?: string
}

/**
 * A field of softly twinkling stars. Purely decorative background layer.
 */
export function Starfield({ count = 90, seed = 7, className = "" }: StarfieldProps) {
  const stars = seededArray(count, seed, (rng) => ({
    top: rng() * 100,
    left: rng() * 100,
    size: 1 + rng() * 2.4,
    delay: rng() * 5,
    duration: 2.5 + rng() * 4,
    gold: rng() > 0.78,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.gold ? "var(--gold)" : "var(--foreground)",
            boxShadow: s.gold
              ? "0 0 6px var(--gold), 0 0 12px var(--gold)"
              : "0 0 5px rgba(255,255,255,0.7)",
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
