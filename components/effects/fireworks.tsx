"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type FireworksProps = {
  burstCount?: number
  seed?: number
  className?: string
}

const COLORS = ["var(--gold)", "var(--purple)", "var(--blue)", "var(--gold-soft)"]
const SPARKS_PER_BURST = 14

/**
 * Repeating firework bursts. Each burst is a ring of sparks that fly outward,
 * fade, and fall slightly — then the whole burst loops on its own cadence.
 */
export function Fireworks({ burstCount = 6, seed = 99, className = "" }: FireworksProps) {
  const bursts = seededArray(burstCount, seed, (rng) => ({
    left: 10 + rng() * 80,
    top: 8 + rng() * 45,
    delay: rng() * 6,
    duration: 1.6 + rng() * 1.2,
    interval: 4 + rng() * 4,
    color: COLORS[Math.floor(rng() * COLORS.length)],
    radius: 60 + rng() * 70,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {bursts.map((b, bi) => (
        <div
          key={bi}
          className="absolute"
          style={{ left: `${b.left}%`, top: `${b.top}%` }}
        >
          {Array.from({ length: SPARKS_PER_BURST }).map((_, si) => {
            const angle = (si / SPARKS_PER_BURST) * Math.PI * 2
            const x = Math.cos(angle) * b.radius
            const y = Math.sin(angle) * b.radius
            return (
              <motion.span
                key={si}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: b.color, boxShadow: `0 0 8px ${b.color}` }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: [0, x],
                  y: [0, y, y + 24],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.4],
                }}
                transition={{
                  duration: b.duration,
                  delay: b.delay,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: b.interval,
                  ease: "easeOut",
                }}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
