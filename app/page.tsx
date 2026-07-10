"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { AudioController } from "@/components/audio-controller"
import { LoadingScene } from "@/components/scenes/loading-scene"
import { CelebrationScene } from "@/components/scenes/celebration-scene"
import { CakeScene } from "@/components/scenes/cake-scene"
import { EnvelopeScene } from "@/components/scenes/envelope-scene"
import { GiftScene } from "@/components/scenes/gift-scene"
import { FinalScene } from "@/components/scenes/final-scene"

export default function Page() {
  const name = "Priya"
  const [begun, setBegun] = useState(false)

  return (
    <main className="relative scroll-smooth bg-background text-foreground">
      {/* Scene 1 overlay — sits on top until the visitor taps to begin */}
      <AnimatePresence>
        {!begun && <LoadingScene key="loading" onBegin={() => setBegun(true)} />}
      </AnimatePresence>

      {/* The cinematic, scrollable experience */}
      {begun && (
        <>
          <CelebrationScene name={name} />
          <CakeScene />
          <EnvelopeScene name={name} />
          <GiftScene name={name} />
          <FinalScene name={name} />
          <AudioController play={begun} />
        </>
      )}
    </main>
  )
}
