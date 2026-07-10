"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Cake } from "@/components/cake"
import { Character } from "@/components/character"
import { Fireworks } from "@/components/effects/fireworks"
import { Starfield } from "@/components/effects/starfield"

type Phase = "idle" | "walking" | "blowing" | "blown" | "fireworks"

/**
 * SCENE 3 — the cake rises, a cute character walks in, blows out the flickering
 * candles (leaving a smoke wisp), the scene dims, then fireworks erupt behind.
 * The whole sequence starts the first time the scene scrolls into view.
 */
export function CakeScene() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [phase, setPhase] = useState<Phase>("idle")

  useEffect(() => {
    if (!inView) return
    const timers: ReturnType<typeof setTimeout>[] = []
    timers.push(setTimeout(() => setPhase("walking"), 400))
    timers.push(setTimeout(() => setPhase("blowing"), 3000))
    timers.push(setTimeout(() => setPhase("blown"), 4200))
    timers.push(setTimeout(() => setPhase("fireworks"), 5000))
    return () => timers.forEach(clearTimeout)
  }, [inView])

  const candlesLit = phase === "walking" || phase === "blowing" || phase === "idle"
  const dimmed = phase === "blown" || phase === "fireworks"
  const characterState =
    phase === "walking" ? "walking" : phase === "blowing" ? "blowing" : phase === "idle" ? "idle" : "done"

  return (
    <section ref={ref} className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Starfield count={60} seed={17} />

      {/* Darkening overlay after the candles are blown out */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-20 bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: dimmed ? 0.45 : 0 }}
        transition={{ duration: 1.2 }}
      />

      {phase === "fireworks" && <Fireworks burstCount={7} seed={5} className="z-30" />}

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6">
        <motion.h2
          className="mb-14 font-serif text-2xl text-foreground/85 text-balance sm:text-3xl md:text-4xl glow-soft"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          Make a wish...
        </motion.h2>

        <div className="relative flex min-h-56 items-end justify-center">
          {/* Cake rises up into place */}
          <motion.div
            initial={{ y: 120, opacity: 0, scale: 0.9 }}
            animate={inView ? { y: 0, opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Cake candlesLit={candlesLit} />
          </motion.div>

          {/* Character walks in from the left and stops beside the cake */}
          <motion.div
            className="absolute bottom-0 left-1/2 z-10"
            initial={{ x: "-60vw", opacity: 0 }}
            animate={
              phase === "idle"
                ? { x: "-60vw", opacity: 0 }
                : { x: "-190px", opacity: 1 }
            }
            transition={{ duration: 2.4, ease: "easeInOut" }}
          >
            <Character state={characterState} />
          </motion.div>
        </div>

        <motion.p
          className="mt-16 text-center text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "fireworks" ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          The wish is made, the candles are out — let the celebration begin.
        </motion.p>
      </div>
    </section>
  )
}
