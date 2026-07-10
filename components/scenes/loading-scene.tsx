"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Starfield } from "@/components/effects/starfield"
import { FloatingParticles } from "@/components/effects/floating-particles"

type LoadingSceneProps = {
  onBegin: () => void
}

/**
 * SCENE 1 — a dark, starry loading screen.
 * Shows an intro line, then after ~2s invites the visitor to tap to begin.
 */
export function LoadingScene({ onBegin }: LoadingSceneProps) {
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowPrompt(true), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.section
      role="button"
      tabIndex={0}
      aria-label="Tap anywhere to begin the birthday surprise"
      onClick={showPrompt ? onBegin : undefined}
      onKeyDown={(e) => {
        if (showPrompt && (e.key === "Enter" || e.key === " ")) onBegin()
      }}
      className="fixed inset-0 z-50 flex select-none items-center justify-center overflow-hidden bg-background"
      style={{ cursor: showPrompt ? "pointer" : "default" }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
    >
      <Starfield count={110} />
      <FloatingParticles count={22} />

      {/* Radial glow behind the text */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--purple), transparent 70%)" }}
      />

      <div className="relative z-10 px-6 text-center">
        <AnimatePresence mode="wait">
          {!showPrompt ? (
            <motion.p
              key="intro"
              className="font-serif text-2xl leading-relaxed text-foreground/90 text-balance sm:text-3xl md:text-4xl glow-soft"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              Someone has a surprise waiting for you...
            </motion.p>
          ) : (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <motion.h2
                className="font-serif text-3xl text-gold glow-gold sm:text-4xl md:text-5xl"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                Tap anywhere to begin
              </motion.h2>
              <motion.span
                className="text-sm uppercase tracking-[0.3em] text-muted-foreground"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                the magic awaits
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
