"use client"

import { AnimatePresence, motion } from "framer-motion"

type CakeProps = {
  candlesLit: boolean
  candleCount?: number
}

/**
 * A layered birthday cake built entirely with styled elements so the candles
 * can be lit, flickering, and then blown out with a rising smoke wisp.
 */
export function Cake({ candlesLit, candleCount = 5 }: CakeProps) {
  const candles = Array.from({ length: candleCount })

  return (
    <div className="relative flex flex-col items-center">
      {/* Warm glow that only shows while the candles are lit */}
      <motion.div
        aria-hidden
        className="absolute -top-10 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-2xl"
        style={{ background: "radial-gradient(circle, var(--gold), transparent 70%)" }}
        animate={{ opacity: candlesLit ? 0.75 : 0 }}
        transition={{ duration: 1 }}
      />

      {/* Candles */}
      <div className="relative z-10 flex items-end gap-3">
        {candles.map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            {/* Flame / smoke */}
            <div className="relative flex h-10 w-4 items-end justify-center">
              <AnimatePresence>
                {candlesLit ? (
                  <motion.span
                    key="flame"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-1 h-5 w-2.5 rounded-full"
                    style={{
                      background: "radial-gradient(circle at 50% 70%, #fff8c4, var(--gold) 45%, oklch(0.6 0.2 40) 90%)",
                      boxShadow: "0 0 10px var(--gold), 0 0 20px var(--gold)",
                      transformOrigin: "bottom center",
                      animation: `flame-flicker ${0.6 + i * 0.08}s ease-in-out infinite`,
                    }}
                  />
                ) : (
                  <motion.span
                    key="smoke"
                    initial={{ opacity: 0.7, y: 0, scale: 0.6 }}
                    animate={{ opacity: 0, y: -34, scale: 1.5 }}
                    transition={{ duration: 2.2, ease: "easeOut" }}
                    className="absolute bottom-2 h-3 w-3 rounded-full bg-foreground/50 blur-[3px]"
                  />
                )}
              </AnimatePresence>
            </div>
            {/* Wick + candle stick */}
            <span className="h-1 w-px bg-foreground/60" />
            <span
              className="h-9 w-2 rounded-sm"
              style={{
                background: i % 2 === 0
                  ? "repeating-linear-gradient(45deg, var(--purple), var(--purple) 4px, #fff 4px, #fff 8px)"
                  : "repeating-linear-gradient(45deg, var(--blue), var(--blue) 4px, #fff 4px, #fff 8px)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Top tier */}
      <div className="relative -mt-1 h-16 w-44 rounded-t-md rounded-b-sm bg-[oklch(0.9_0.05_20)]">
        <div className="absolute inset-x-0 top-0 h-4 rounded-t-md bg-[oklch(0.95_0.03_20)]" />
        {/* frosting drips */}
        <div className="absolute -bottom-2 left-0 right-0 flex justify-between px-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <span key={i} className="h-3 w-4 rounded-b-full bg-[oklch(0.95_0.03_20)]" />
          ))}
        </div>
      </div>

      {/* Bottom tier */}
      <div className="relative h-24 w-64 rounded-b-lg rounded-t-sm bg-[oklch(0.82_0.08_310)]">
        <div className="absolute inset-x-0 top-0 h-5 bg-[oklch(0.9_0.05_310)]" />
        <div className="absolute inset-x-0 top-8 flex justify-around">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="mt-1 h-2 w-2 rounded-full"
              style={{ background: i % 2 ? "var(--gold)" : "var(--blue)" }}
            />
          ))}
        </div>
      </div>

      {/* Plate */}
      <div className="h-3 w-80 rounded-full bg-foreground/20 blur-[1px]" />
    </div>
  )
}
