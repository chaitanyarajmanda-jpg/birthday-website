"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type BalloonsProps = {
  count?: number
  seed?: number
  className?: string
}

const PALETTE = [
  { body: "var(--purple)", shine: "rgba(255,255,255,0.45)" },
  { body: "var(--blue)", shine: "rgba(255,255,255,0.4)" },
  { body: "var(--gold)", shine: "rgba(255,255,255,0.55)" },
]

/**
 * Balloons that slowly float up from below the viewport, gently swaying.
 */
export function Balloons({ count = 16, seed = 13, className = "" }: BalloonsProps) {
  const balloons = seededArray(count, seed, (rng) => {
    const palette = PALETTE[Math.floor(rng() * PALETTE.length)]
    return {
      left: rng() * 100,
      width: 34 + rng() * 34,
      duration: 12 + rng() * 12,
      delay: rng() * 12,
      sway: (rng() - 0.5) * 60,
      ...palette,
    }
  })

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {balloons.map((b, i) => (
        <motion.div
          key={i}
          className="absolute bottom-[-20%]"
          style={{ left: `${b.left}%` }}
          initial={{ y: 0 }}
          animate={{ y: "-130vh", x: [0, b.sway, -b.sway, 0] }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div
            className="relative rounded-[50%]"
            style={{
              width: `${b.width}px`,
              height: `${b.width * 1.2}px`,
              background: `radial-gradient(circle at 32% 28%, ${b.shine}, ${b.body} 62%)`,
              boxShadow: `0 0 22px ${b.body}`,
            }}
          >
            <span
              className="absolute left-1/2 top-full h-8 w-px -translate-x-1/2"
              style={{ background: "rgba(255,255,255,0.35)" }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
