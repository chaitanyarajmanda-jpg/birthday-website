"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type FloatingParticlesProps = {
  count?: number
  seed?: number
  className?: string
}

/**
 * Tiny glowing motes that drift gently upward and sideways forever.
 * Used to give every scene a subtle sense of magic.
 */
export function FloatingParticles({ count = 26, seed = 21, className = "" }: FloatingParticlesProps) {
  const particles = seededArray(count, seed, (rng) => ({
    left: rng() * 100,
    top: rng() * 100,
    size: 2 + rng() * 5,
    duration: 8 + rng() * 10,
    delay: rng() * 8,
    drift: 20 + rng() * 40,
    gold: rng() > 0.5,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.gold ? "var(--gold)" : "var(--blue)",
            boxShadow: p.gold ? "0 0 8px var(--gold)" : "0 0 8px var(--blue)",
          }}
          animate={{
            y: [0, -p.drift, 0],
            x: [0, p.drift * 0.5, 0],
            opacity: [0.15, 0.9, 0.15],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
