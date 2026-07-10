"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Mail } from "lucide-react"
import { FloatingParticles } from "@/components/effects/floating-particles"
import { Starfield } from "@/components/effects/starfield"
import { Typewriter } from "@/components/typewriter"

type EnvelopeSceneProps = {
  name: string
}

// PLACEHOLDER letter copy — customize freely.
const LETTER_LINES = [
  "On this special day, I wanted to pause and tell you how much you mean to everyone lucky enough to know you.",
  "Your kindness lights up every room, and your laughter is the kind people remember for years.",
  "May this year be filled with adventures worth chasing and quiet moments worth savoring.",
  "Here's to you — today and always.",
]

/**
 * SCENE 4 — a bouncing envelope. Click to open it; a letter slides up and its
 * lines are revealed with a typing animation.
 */
export function EnvelopeScene({ name }: EnvelopeSceneProps) {
  const [open, setOpen] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden py-24">
      <Starfield count={50} seed={23} />
      <FloatingParticles count={16} seed={31} />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6">
        <motion.h2
          className="mb-12 font-serif text-2xl text-foreground/85 sm:text-3xl md:text-4xl glow-soft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1 }}
        >
          A letter for you
        </motion.h2>

        {!open ? (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open the birthday letter"
            className="group relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="relative flex h-40 w-64 items-center justify-center rounded-lg border border-gold/40 bg-card shadow-2xl transition-transform group-hover:scale-105"
              style={{ boxShadow: "0 0 30px oklch(0.83 0.14 84 / 0.35)" }}
            >
              {/* envelope flap */}
              <div
                className="absolute left-0 top-0 h-0 w-0"
                style={{
                  borderLeft: "128px solid transparent",
                  borderRight: "128px solid transparent",
                  borderTop: "70px solid var(--card)",
                  filter: "brightness(0.85)",
                }}
              />
              <Mail className="relative z-10 h-12 w-12 text-gold" aria-hidden />
              <span
                className="absolute bottom-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-xs font-semibold text-accent-foreground"
                style={{ boxShadow: "0 0 14px var(--gold)" }}
              >
                {name ? name.charAt(0) : "♥"}
              </span>
            </motion.div>
            <span className="mt-6 block text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Tap to open
            </span>
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.article
              key="letter"
              initial={{ opacity: 0, y: 60, rotateX: 45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-lg border border-gold/30 bg-[oklch(0.96_0.02_85)] p-8 text-left shadow-2xl sm:p-10"
              style={{ boxShadow: "0 0 40px oklch(0.83 0.14 84 / 0.3)" }}
            >
              <p className="mb-6 font-serif text-2xl text-[oklch(0.35_0.06_300)]">
                Dear {name || "friend"},
              </p>
              <div className="space-y-4 font-serif text-base leading-relaxed text-[oklch(0.3_0.03_290)] sm:text-lg">
                {LETTER_LINES.map((line, i) => (
                  <p key={i} className={i > lineIndex ? "opacity-0" : ""}>
                    {i <= lineIndex && (
                      <Typewriter
                        text={line}
                        start={i === lineIndex}
                        onDone={() => {
                          if (i === lineIndex) setLineIndex((v) => Math.min(v + 1, LETTER_LINES.length))
                        }}
                      />
                    )}
                  </p>
                ))}
              </div>
              <p className="mt-8 text-right font-serif text-lg italic text-[oklch(0.45_0.1_300)]">
                With love
              </p>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}
