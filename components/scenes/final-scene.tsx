"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { Starfield } from "@/components/effects/starfield"
import { Fireworks } from "@/components/effects/fireworks"
import { Lanterns } from "@/components/effects/lanterns"
import { Fireflies } from "@/components/effects/fireflies"
import { FloatingParticles } from "@/components/effects/floating-particles"
import { BirthdayTitle } from "@/components/birthday-title"

type FinalSceneProps = {
  name: string
}

/**
 * FINAL SCENE — a deep night sky with twinkling stars, drifting fireflies,
 * rising lanterns, and continuous fireworks, closing with the glowing
 * birthday message and a heartfelt farewell.
 */
export function FinalScene({ name }: FinalSceneProps) {
  const viewport = { once: true, amount: 0.4 } as const

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden py-28">
      {/* deeper night gradient */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 100%, oklch(0.2 0.06 285), var(--background) 70%)" }}
      />
      <Starfield count={120} seed={61} />
      <Fireflies count={22} />
      <Lanterns count={12} />
      <Fireworks burstCount={8} seed={13} />
      <FloatingParticles count={18} seed={77} />

      <div className="relative z-10 flex flex-col items-center gap-16 px-6 text-center">
        <motion.p
          className="max-w-2xl font-serif text-2xl leading-relaxed text-foreground/90 text-balance glow-soft sm:text-3xl md:text-4xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 1.4 }}
        >
          May this year bring happiness, success, love, and unforgettable memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <BirthdayTitle name={name} size="lg" />
        </motion.div>

        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 1.2, delay: 0.8 }}
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <Heart className="h-7 w-7 text-gold" style={{ filter: "drop-shadow(0 0 8px var(--gold))" }} aria-hidden />
          </motion.div>
          <p className="font-serif text-xl italic text-foreground/85 sm:text-2xl glow-soft">
            Thank you for being wonderful.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
