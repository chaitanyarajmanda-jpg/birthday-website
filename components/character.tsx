"use client"

import { motion } from "framer-motion"

type CharacterProps = {
  /** "walking" bobs in place; "blowing" leans toward the cake with puffed cheeks. */
  state: "idle" | "walking" | "blowing" | "done"
}

/**
 * A small, cute companion character built with styled elements.
 *
 * PLACEHOLDER: swap this component for a Lottie animation if desired — the
 * parent only relies on the `state` prop to drive the timeline.
 */
export function Character({ state }: CharacterProps) {
  const bobbing = state === "walking"
  const blowing = state === "blowing"

  return (
    <motion.div
      className="relative"
      animate={bobbing ? { y: [0, -6, 0], rotate: [0, -3, 3, 0] } : { y: 0, rotate: blowing ? -8 : 0 }}
      transition={
        bobbing
          ? { duration: 0.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
          : { duration: 0.4 }
      }
    >
      {/* Party hat */}
      <div className="relative mx-auto flex flex-col items-center">
        <span className="h-2.5 w-2.5 rounded-full bg-gold" style={{ boxShadow: "0 0 8px var(--gold)" }} />
        <div
          className="h-8 w-0 border-x-[16px] border-b-[30px] border-x-transparent"
          style={{ borderBottomColor: "var(--purple)" }}
        />
      </div>

      {/* Head + body */}
      <div
        className="relative flex h-20 w-20 items-center justify-center rounded-[42%] bg-[oklch(0.62_0.16_258)]"
        style={{ boxShadow: "0 0 18px oklch(0.6 0.16 258 / 0.6)" }}
      >
        {/* eyes */}
        <div className="flex gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-background" />
          <span className="h-2.5 w-2.5 rounded-full bg-background" />
        </div>
        {/* cheeks */}
        <span className="absolute left-2 top-11 h-2 w-2.5 rounded-full bg-[oklch(0.75_0.15_20)]/70" />
        <span className="absolute right-2 top-11 h-2 w-2.5 rounded-full bg-[oklch(0.75_0.15_20)]/70" />
        {/* mouth: puckered when blowing, smiling otherwise */}
        {blowing ? (
          <span className="absolute top-12 h-2.5 w-2.5 rounded-full bg-background/90" />
        ) : (
          <span className="absolute top-12 h-1.5 w-4 rounded-b-full border-b-2 border-background/90" />
        )}
      </div>

      {/* Little feet */}
      <div className="mt-1 flex justify-center gap-3">
        <motion.span
          className="h-2 w-4 rounded-full bg-[oklch(0.45_0.12_258)]"
          animate={bobbing ? { rotate: [0, 15, -15, 0] } : { rotate: 0 }}
          transition={{ duration: 0.5, repeat: bobbing ? Number.POSITIVE_INFINITY : 0 }}
        />
        <motion.span
          className="h-2 w-4 rounded-full bg-[oklch(0.45_0.12_258)]"
          animate={bobbing ? { rotate: [0, -15, 15, 0] } : { rotate: 0 }}
          transition={{ duration: 0.5, repeat: bobbing ? Number.POSITIVE_INFINITY : 0 }}
        />
      </div>

      {/* Puff of air while blowing */}
      {blowing && (
        <motion.span
          className="absolute right-[-18px] top-8 h-2 w-2 rounded-full bg-background/70 blur-[1px]"
          initial={{ opacity: 0, x: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.8, 0], x: 40, scale: 1.6 }}
          transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY }}
        />
      )}
    </motion.div>
  )
}
