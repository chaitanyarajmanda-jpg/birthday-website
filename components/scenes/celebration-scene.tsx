"use client"

import { motion } from "framer-motion"
import { ChevronsDown } from "lucide-react"
import { Balloons } from "@/components/effects/balloons"
import { Confetti } from "@/components/effects/confetti"
import { FloatingParticles } from "@/components/effects/floating-particles"
import { Starfield } from "@/components/effects/starfield"
import { BirthdayTitle } from "@/components/birthday-title"

type CelebrationSceneProps = {
  name: string
}

/**
 * SCENE 2 — the magical reveal. Balloons rise, confetti falls, sparkles
 * drift, and the birthday name scales in with a glowing animation.
 */
export function CelebrationScene({ name }: CelebrationSceneProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Starfield count={70} seed={3} />
      <Balloons count={18} />
      <Confetti count={70} />
      <FloatingParticles count={24} seed={9} />

      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--purple), transparent 70%)" }}
      />

      <div className="relative z-10 px-6">
        <BirthdayTitle name={name} />

        <motion.p
          className="mx-auto mt-8 max-w-md text-center text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.6 }}
        >
          Today the whole world sparkles a little brighter, because it&apos;s the day you were born.
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 2.6 },
          y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll to continue</span>
        <ChevronsDown className="h-5 w-5" aria-hidden />
      </motion.div>
    </section>
  )
}
