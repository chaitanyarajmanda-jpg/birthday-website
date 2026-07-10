"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

type AudioControllerProps = {
  /** When true, playback is attempted (after a user gesture has occurred). */
  play: boolean
}

/**
 * Background music player.
 *
 * PLACEHOLDER: drop your track at `public/music/birthday.mp3`.
 * Playback starts once `play` becomes true, which the experience only sets
 * after the visitor taps "begin" — satisfying browser autoplay policies.
 */
export function AudioController({ play }: AudioControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [muted, setMuted] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    if (play && !muted) {
      audio.play().then(
        () => setReady(true),
        () => setReady(false),
      )
    } else {
      audio.pause()
    }
  }, [play, muted])

  if (!play) return null

  return (
    <>
      <audio ref={audioRef} loop preload="auto" aria-hidden>
        {/* Replace with your own royalty-free birthday track */}
        <source src="/music/birthday.mp3" type="audio/mpeg" />
      </audio>
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
        className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-gold backdrop-blur-md transition-transform hover:scale-110"
        style={{ boxShadow: "0 0 16px oklch(0.83 0.14 84 / 0.4)" }}
      >
        {muted || !ready ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </>
  )
}
