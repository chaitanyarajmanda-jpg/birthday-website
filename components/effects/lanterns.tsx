"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type LanternsProps = {
  count?: number
  seed?: number
  className?: string
}

/**
 * Glowing paper lanterns that slowly rise into the night sky.
 */
export function Lanterns({ count = 12, seed = 55, className = "" }: LanternsProps) {
  const lanterns = seededArray(count, seed, (rng) => ({
    left: rng() * 100,
    width: 20 + rng() * 22,
    duration: 16 + rng() * 14,
    delay: rng() * 16,
    sway: (rng() - 0.5) * 50,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {lanterns.map((l, i) => (
        <motion.div
          key={i}
          className="absolute bottom-[-15%]"
          style={{ left: `${l.left}%` }}
          initial={{ y: 0 }}
          animate={{ y: "-125vh", x: [0, l.sway, -l.sway, 0] }}
          transition={{
            duration: l.duration,
            delay: l.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div
            className="rounded-md rounded-t-xl"
            style={{
              width: `${l.width}px`,
              height: `${l.width * 1.3}px`,
              background: "linear-gradient(180deg, var(--gold-soft), var(--gold) 55%, oklch(0.6 0.16 45))",
              boxShadow: "0 0 24px var(--gold), 0 0 48px var(--gold)",
            }}
          />
          <span
            className="mx-auto block h-1 w-1 rounded-full"
            style={{ background: "var(--gold)", boxShadow: "0 0 8px var(--gold)" }}
          />
        </motion.div>
      ))}
    </div>
  )
}
