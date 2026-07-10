"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { seededArray } from "@/lib/random"
import { Starfield } from "@/components/effects/starfield"
import { FloatingParticles } from "@/components/effects/floating-particles"

type GiftSceneProps = {
  name: string
}

const burstParticles = seededArray(24, 88, (rng) => ({
  angle: rng() * Math.PI * 2,
  distance: 80 + rng() * 140,
  size: 4 + rng() * 6,
  delay: rng() * 0.2,
}))

/**
 * SCENE 5 — a gently shaking gift box. Click to lift the lid; golden particles
 * burst out and a hidden birthday message is revealed.
 */
export function GiftScene({ name }: GiftSceneProps) {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden py-24">
      <Starfield count={50} seed={44} />
      <FloatingParticles count={16} seed={52} />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">
        <motion.h2
          className="mb-12 font-serif text-2xl text-foreground/85 sm:text-3xl md:text-4xl glow-soft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1 }}
        >
          One more surprise
        </motion.h2>

        <div className="relative flex h-64 items-end justify-center">
          {/* Particle burst */}
          {open && (
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3">
              {burstParticles.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute h-2 w-2 rounded-full"
                  style={{ background: "var(--gold)", boxShadow: "0 0 10px var(--gold)" }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{
                    x: Math.cos(p.angle) * p.distance,
                    y: Math.sin(p.angle) * p.distance - 40,
                    opacity: 0,
                    scale: 1.4,
                  }}
                  transition={{ duration: 1.4, delay: p.delay, ease: "easeOut" }}
                />
              ))}
            </div>
          )}

          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open the gift box"
            className="relative"
            disabled={open}
            animate={open ? { rotate: 0 } : { rotate: [0, -3, 3, -3, 0] }}
            transition={open ? {} : { duration: 0.6, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1.2 }}
          >
            {/* Lid */}
            <motion.div
              className="absolute -top-4 left-1/2 z-20 h-8 w-40 -translate-x-1/2 rounded-md bg-[oklch(0.6_0.18_300)]"
              style={{ boxShadow: "0 0 20px oklch(0.62 0.19 300 / 0.5)" }}
              animate={open ? { y: -90, rotate: -18, opacity: 0 } : { y: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {/* bow */}
              <span className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-gold" style={{ boxShadow: "0 0 12px var(--gold)" }} />
            </motion.div>

            {/* Box body */}
            <div
              className="relative flex h-32 w-36 items-center justify-center overflow-hidden rounded-md bg-[oklch(0.5_0.16_300)]"
              style={{ boxShadow: "0 0 26px oklch(0.62 0.19 300 / 0.45)" }}
            >
              {/* vertical ribbon */}
              <span className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gold/90" />
            </div>

            {!open && (
              <span className="mt-6 block text-sm uppercase tracking-[0.3em] text-muted-foreground">
                Tap to unwrap
              </span>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-10 max-w-md"
            >
              <p className="font-serif text-2xl text-gold glow-gold sm:text-3xl">
                {name ? `${name}, you are the gift.` : "You are the gift."}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                The world is warmer, brighter, and kinder simply because you are in it. Never forget how deeply you are loved.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
