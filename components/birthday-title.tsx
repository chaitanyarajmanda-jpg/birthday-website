"use client"

import { motion } from "framer-motion"

type BirthdayTitleProps = {
  name: string
  size?: "lg" | "xl"
  delay?: number
}

/**
 * The recurring "Happy Birthday {name}" headline with an elegant scale-in
 * and a soft breathing glow. If no name is provided it simply reads
 * "Happy Birthday".
 */
export function BirthdayTitle({ name, size = "xl", delay = 0 }: BirthdayTitleProps) {
  const nameClass =
    size === "xl"
      ? "text-6xl sm:text-7xl md:text-8xl lg:text-9xl"
      : "text-5xl sm:text-6xl md:text-7xl"

  return (
    <div className="flex flex-col items-center text-center">
      <motion.p
        className="font-serif text-xl uppercase tracking-[0.35em] text-foreground/80 sm:text-2xl md:text-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay }}
      >
        Happy Birthday
      </motion.p>

      {name ? (
        <motion.h1
          className={`mt-2 font-serif font-semibold text-gold text-balance glow-gold ${nameClass}`}
          initial={{ opacity: 0, scale: 0.5, filter: "blur(12px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.3, delay: delay + 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="inline-block"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            {name}
          </motion.span>
        </motion.h1>
      ) : null}
    </div>
  )
}
