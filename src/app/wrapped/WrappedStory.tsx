"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, RotateCcw, Share2, ArrowUpRight } from "lucide-react"

/* ─────────────────────────────────────────────────────────────
   All numbers below are pulled from the real story-of-acre data
   (projects registry, contribution grid, content, bio).
   ───────────────────────────────────────────────────────────── */

const SLIDE_COUNT = 11

/* Per-slide signature gradients — the one place the site breaks
   its monochrome rule, because that is what a Wrapped is for. */
const GRADIENTS = [
  "linear-gradient(160deg,#0a0a0a 0%,#1a1a1a 60%,#000 100%)", // cover
  "linear-gradient(160deg,#5b21b6 0%,#9333ea 55%,#1e1b4b 100%)", // projects
  "linear-gradient(160deg,#b45309 0%,#f59e0b 50%,#7c2d12 100%)", // hackathons
  "linear-gradient(160deg,#14532d 0%,#16a34a 45%,#052e16 100%)", // chain
  "linear-gradient(160deg,#0c4a6e 0%,#0ea5e9 50%,#082f49 100%)", // stack
  "linear-gradient(160deg,#9f1239 0%,#f43f5e 50%,#4c0519 100%)", // events
  "linear-gradient(160deg,#92400e 0%,#fb923c 50%,#431407 100%)", // month
  "linear-gradient(160deg,#1e3a8a 0%,#6366f1 55%,#172554 100%)", // communities
  "linear-gradient(160deg,#374151 0%,#9ca3af 50%,#111827 100%)", // words
  "linear-gradient(160deg,#701a75 0%,#ec4899 50%,#2e1065 100%)", // persona
  "linear-gradient(160deg,#111 0%,#262626 55%,#000 100%)", // outro
]

/* Count-up that runs whenever the component mounts (i.e. its slide
   becomes active, because AnimatePresence remounts slides). */
function Stat({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
      setN(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])
  return <>{n}</>
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.5 }}
      className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.4em] text-white/70"
    >
      {children}
    </motion.p>
  )
}

/* A single slide's inner content, keyed by index. */
function SlideBody({ index }: { index: number }) {
  const rise = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  }

  switch (index) {
    case 0:
      return (
        <div className="flex flex-col items-center text-center gap-5">
          <Kicker>Acre · Acrepedia</Kicker>
          <motion.h1
            {...rise}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold leading-[0.85] text-white text-6xl sm:text-8xl"
          >
            2026
            <br />
            WRAPPED
          </motion.h1>
          <motion.p
            {...rise}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="max-w-xs text-sm text-white/70"
          >
            A year on-chain — every project, podium, and party. Tap to begin.
          </motion.p>
        </div>
      )

    case 1:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>You shipped</Kicker>
          <div className="font-heading font-bold leading-none text-white text-[7rem] sm:text-[12rem]">
            <Stat value={11} />
          </div>
          <motion.p {...rise} transition={{ delay: 0.4, duration: 0.6 }} className="text-lg sm:text-2xl text-white font-heading">
            projects this year
          </motion.p>
          <motion.p {...rise} transition={{ delay: 0.6, duration: 0.6 }} className="max-w-xs text-sm text-white/75">
            From a World Cup card game to an on-chain credit score — built, shipped, and demoed.
          </motion.p>
        </div>
      )

    case 2:
      return (
        <div className="flex flex-col items-center text-center gap-5">
          <Kicker>Hackathon season</Kicker>
          <div className="flex items-end gap-8">
            <div>
              <div className="font-heading font-bold leading-none text-white text-7xl sm:text-9xl">
                <Stat value={6} />
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-white/70">hackathons</p>
            </div>
            <div>
              <div className="font-heading font-bold leading-none text-white text-7xl sm:text-9xl">
                <Stat value={2} />
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-white/70">podiums 🏆</p>
            </div>
          </div>
          <motion.div {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="mt-2 flex flex-col gap-2 w-full max-w-sm">
            {[
              ["Moment", "Runner-Up · TXODD World Cup, Superteam Thailand"],
              ["Medusa", "Runner-Up Thailand · dev3pack Global Hackathon"],
            ].map(([name, note]) => (
              <div key={name} className="rounded-md border border-white/25 bg-black/20 px-4 py-3 text-left backdrop-blur-sm">
                <p className="font-heading font-bold text-white">{name}</p>
                <p className="font-mono text-[11px] text-white/75">{note}</p>
              </div>
            ))}
          </motion.div>
        </div>
      )

    case 3:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>Your #1 chain</Kicker>
          <motion.h2
            {...rise}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-white text-6xl sm:text-8xl"
          >
            SOLANA
          </motion.h2>
          <motion.p {...rise} transition={{ delay: 0.4, duration: 0.6 }} className="text-sm text-white/80">
            7 of your builds lived here this year.
          </motion.p>
          <motion.div {...rise} transition={{ delay: 0.6, duration: 0.6 }} className="mt-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-white/70">
            <span>Runners-up:</span>
            <span className="rounded border border-white/30 px-2 py-1">Avalanche</span>
            <span className="rounded border border-white/30 px-2 py-1">Polkadot</span>
          </motion.div>
        </div>
      )

    case 4:
      return (
        <div className="flex flex-col items-center text-center gap-5 w-full max-w-sm">
          <Kicker>Your most-used stack</Kicker>
          <div className="flex w-full flex-col gap-2">
            {["Next.js", "Tailwind CSS", "Solana web3.js", "Wallet Adapter", "MagicBlock VRF"].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.45 }}
                className="flex items-center gap-4 rounded-md bg-black/20 px-4 py-3 text-left backdrop-blur-sm"
              >
                <span className="font-heading font-bold text-white/50 text-2xl w-8">{i + 1}</span>
                <span className="font-heading text-lg text-white">{tech}</span>
              </motion.div>
            ))}
          </div>
          <motion.p {...rise} transition={{ delay: 0.9, duration: 0.6 }} className="text-sm text-white/75">
            The toolkit behind almost every build.
          </motion.p>
        </div>
      )

    case 5:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>Off the keyboard</Kicker>
          <div className="font-heading font-bold leading-none text-white text-[7rem] sm:text-[12rem]">
            <Stat value={10} />
          </div>
          <motion.p {...rise} transition={{ delay: 0.4, duration: 0.6 }} className="text-lg sm:text-2xl text-white font-heading">
            events you led or organized
          </motion.p>
          <motion.p {...rise} transition={{ delay: 0.6, duration: 0.6 }} className="max-w-xs text-sm text-white/75">
            Workshops, hackathons, watch parties, and padel raves — across Chula, Kasetsart & Thammasat.
          </motion.p>
        </div>
      )

    case 6:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>Your biggest month</Kicker>
          <motion.h2
            {...rise}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-white text-7xl sm:text-9xl"
          >
            JULY
          </motion.h2>
          <motion.p {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="max-w-xs text-sm text-white/80">
            A World Cup hackathon, two watch parties, and three projects — Moment, Obsession & AcreLabs — all at once. You don&apos;t rest.
          </motion.p>
        </div>
      )

    case 7:
      return (
        <div className="flex flex-col items-center text-center gap-5">
          <Kicker>You repped</Kicker>
          <div className="font-heading font-bold leading-none text-white text-8xl sm:text-9xl">
            <Stat value={9} />
          </div>
          <p className="font-heading text-lg text-white">communities & ecosystems</p>
          <motion.div {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="flex max-w-sm flex-wrap justify-center gap-2">
            {["Team1", "Colosseum", "dev3pack", "IslandDAO", "MagicBlock", "Pacifica", "Superteam TH", "Cursor", "ID Chula"].map((c) => (
              <span key={c} className="rounded-full border border-white/30 bg-black/20 px-3 py-1 font-mono text-[11px] text-white/85 backdrop-blur-sm">
                {c}
              </span>
            ))}
          </motion.div>
        </div>
      )

    case 8:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>You also wrote</Kicker>
          <div className="font-heading font-bold leading-none text-white text-[7rem] sm:text-[11rem]">
            <Stat value={2} />
          </div>
          <p className="font-heading text-lg text-white">published articles</p>
          <motion.div {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="flex max-w-sm flex-col gap-2 text-left">
            {[
              "Megapot vs Thai Government Lottery: Which Offers Better Odds?",
              "Before the TGE — Why GRVT's Team & Tokenomics Converge Into the Strongest Risk",
            ].map((t) => (
              <p key={t} className="rounded-md border border-white/25 bg-black/20 px-4 py-2 font-mono text-[11px] text-white/80 backdrop-blur-sm">
                {t}
              </p>
            ))}
          </motion.div>
        </div>
      )

    case 9:
      return (
        <div className="flex flex-col items-center text-center gap-4">
          <Kicker>Your 2026 persona</Kicker>
          <motion.h2
            {...rise}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-white text-5xl sm:text-7xl leading-[0.9]"
          >
            THE
            <br />
            ONCHAIN HOST
          </motion.h2>
          <motion.p {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="max-w-xs text-sm text-white/80">
            Part product architect, part hype-man. You ship the demo <em>and</em> you fill the room.
          </motion.p>
        </div>
      )

    case 10:
      return (
        <div className="flex flex-col items-center text-center gap-5">
          <Kicker>That was your year</Kicker>
          <motion.h2
            {...rise}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading font-bold text-white text-4xl sm:text-6xl leading-tight"
          >
            See you on-chain
            <br />
            in 2027.
          </motion.h2>
          <motion.div {...rise} transition={{ delay: 0.5, duration: 0.6 }} className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/70">
            <span className="rounded border border-white/25 px-2 py-1">11 projects</span>
            <span className="rounded border border-white/25 px-2 py-1">6 hackathons</span>
            <span className="rounded border border-white/25 px-2 py-1">10 events</span>
          </motion.div>
        </div>
      )

    default:
      return null
  }
}

export default function WrappedStory() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [shareMsg, setShareMsg] = useState<string | null>(null)
  const pointer = useRef<{ x: number; t: number } | null>(null)

  const go = useCallback((next: number) => {
    setIndex((cur) => {
      const clamped = Math.max(0, Math.min(SLIDE_COUNT - 1, next))
      setDir(clamped >= cur ? 1 : -1)
      return clamped
    })
  }, [])

  const prev = useCallback(() => go(index - 1), [go, index])
  const next = useCallback(() => go(index + 1), [go, index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") next()
      if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [next, prev])

  const onPointerDown = (e: React.PointerEvent) => {
    pointer.current = { x: e.clientX, t: Date.now() }
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointer.current
    pointer.current = null
    if (!start) return
    const dx = e.clientX - start.x
    if (Math.abs(dx) > 45) {
      dx < 0 ? next() : prev()
      return
    }
    // treat as a tap: left third = back, otherwise forward
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const rel = (e.clientX - rect.left) / rect.width
    rel < 0.3 ? prev() : next()
  }

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : ""
    const data = {
      title: "Acre Wrapped 2026",
      text: "My 2026 on-chain, Spotify-Wrapped style 👇",
      url,
    }
    try {
      if (navigator.share) {
        await navigator.share(data)
        return
      }
      await navigator.clipboard.writeText(url)
      setShareMsg("Link copied!")
      setTimeout(() => setShareMsg(null), 2000)
    } catch {
      /* user cancelled or unsupported — no-op */
    }
  }

  const isLast = index === SLIDE_COUNT - 1

  return (
    <div
      className="relative flex h-[calc(100svh-4rem-env(safe-area-inset-bottom))] w-full items-center justify-center overflow-hidden select-none md:h-[calc(100svh-3.5rem)]"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {/* Animated gradient background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
          style={{ background: GRADIENTS[index] }}
        />
      </AnimatePresence>

      {/* Progress bars */}
      <div className="absolute inset-x-0 top-0 z-20 flex gap-1.5 px-4 pt-4">
        {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
          <div key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: i < index ? "100%" : i === index ? "100%" : "0%" }}
            />
          </div>
        ))}
      </div>

      {/* Slide content */}
      <div className="relative z-10 flex h-full w-full items-center justify-center overflow-y-auto px-6 py-16">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md"
          >
            <SlideBody index={index} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Outro actions (only on last slide) */}
      {isLast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="absolute inset-x-0 bottom-6 z-30 flex flex-wrap items-center justify-center gap-3 px-6"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
        >
          <button
            onClick={share}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105"
          >
            <Share2 className="size-4" />
            {shareMsg ?? "Share"}
          </button>
          <Link
            href="/"
            onPointerDown={(e) => e.stopPropagation()}
            className="flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
          >
            Visit the site <ArrowUpRight className="size-4" />
          </Link>
          <button
            onClick={() => go(0)}
            aria-label="Replay"
            className="flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
          >
            <RotateCcw className="size-4" /> Replay
          </button>
        </motion.div>
      )}

      {/* Prev / Next hints (desktop) */}
      <button
        onClick={prev}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        aria-label="Previous"
        disabled={index === 0}
        className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-sm transition hover:bg-black/40 hover:text-white disabled:opacity-0 md:block"
      >
        <ChevronLeft className="size-6" />
      </button>
      {!isLast && (
        <button
          onClick={next}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          aria-label="Next"
          className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/20 p-2 text-white/70 backdrop-blur-sm transition hover:bg-black/40 hover:text-white md:block"
        >
          <ChevronRight className="size-6" />
        </button>
      )}

      {/* Tap hint (first slide only) */}
      {index === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
          className="pointer-events-none absolute bottom-8 z-20 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60"
        >
          tap / swipe →
        </motion.p>
      )}
    </div>
  )
}
