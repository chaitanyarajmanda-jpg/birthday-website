"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type FirefliesProps = {
  count?: number
  seed?: number
  className?: string
}

/**
 * Fireflies that wander slowly around the scene, pulsing their glow.
 */
export function Fireflies({ count = 20, seed = 71, className = "" }: FirefliesProps) {
  const flies = seededArray(count, seed, (rng) => ({
    left: rng() * 100,
    top: rng() * 100,
    size: 3 + rng() * 3,
    duration: 6 + rng() * 8,
    delay: rng() * 6,
    dx: (rng() - 0.5) * 120,
    dy: (rng() - 0.5) * 120,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {flies.map((f, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            backgroundColor: "var(--gold)",
            boxShadow: "0 0 10px var(--gold), 0 0 20px var(--gold)",
          }}
          animate={{
            x: [0, f.dx, -f.dx * 0.5, 0],
            y: [0, f.dy, -f.dy * 0.5, 0],
            opacity: [0.1, 1, 0.3, 1, 0.1],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
