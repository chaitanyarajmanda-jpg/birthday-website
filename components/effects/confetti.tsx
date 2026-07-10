"use client"

import { motion } from "framer-motion"
import { seededArray } from "@/lib/random"

type ConfettiProps = {
  count?: number
  seed?: number
  className?: string
}

const COLORS = ["var(--gold)", "var(--purple)", "var(--blue)", "var(--gold-soft)", "#ffffff"]

/**
 * Continuously falling confetti pieces that tumble and rotate as they drop.
 */
export function Confetti({ count = 60, seed = 42, className = "" }: ConfettiProps) {
  const pieces = seededArray(count, seed, (rng) => ({
    left: rng() * 100,
    size: 6 + rng() * 8,
    duration: 5 + rng() * 6,
    delay: rng() * 8,
    rotate: rng() * 360,
    color: COLORS[Math.floor(rng() * COLORS.length)],
    round: rng() > 0.6,
    sway: (rng() - 0.5) * 120,
  }))

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-[-8%]"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * (p.round ? 1 : 1.6)}px`,
            backgroundColor: p.color,
            borderRadius: p.round ? "9999px" : "2px",
          }}
          initial={{ y: "-10vh", opacity: 0 }}
          animate={{
            y: "115vh",
            x: [0, p.sway, -p.sway * 0.5, 0],
            rotate: [p.rotate, p.rotate + 360, p.rotate + 720],
            opacity: [0, 1, 1, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}
