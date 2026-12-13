"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ImageIcon, ArrowUpRight, X } from "lucide-react"
import { Marquee } from "@/components/magicui/marquee"
import { WRAPPED_MONTHS, WRAPPED_TOTAL, type Moment } from "./wrapped-data"

// Accept whatever format the photo was saved in, at full quality — no conversion needed.
const EXTS = ["png", "jpg", "jpeg", "webp", "PNG", "JPG", "JPEG", "WEBP"]

/* One image that tries each extension, then falls back to a labelled placeholder. */
function FallbackImage({
  src,
  alt,
  imgClassName,
  boxClassName,
  showLabel = false,
}: {
  src: string
  alt: string
  imgClassName?: string
  boxClassName?: string
  showLabel?: boolean
}) {
  const base = src.replace(/\.[^./]+$/, "")
  const [i, setI] = useState(0)
  const candidates = EXTS.map((e) => `${base}.${e}`)

  if (i >= candidates.length) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 border border-dashed border-black/20 bg-[#f4f4f4] text-black/40 ${boxClassName ?? ""}`}>
        <ImageIcon className="size-6" />
        {showLabel && (
          <span className="px-3 text-center font-mono text-[10px] leading-tight">
            {base.split("/").pop()}
          </span>
        )}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={candidates[i]}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setI((v) => v + 1)}
      className={imgClassName}
    />
  )
}

/* Count-up that runs on mount — the "popup" number. */
function CountUp({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setN(Math.round((1 - Math.pow(1 - t, 3)) * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])
  return <>{n}</>
}

/* Small drifting tile used in the top marquee strip. */
function MarqueePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-36 shrink-0 rounded-sm bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.4)] sm:w-44">
      <FallbackImage
        src={src}
        alt={alt}
        imgClassName="aspect-[4/5] h-full w-full object-cover"
        boxClassName="aspect-[4/5] w-full"
      />
    </div>
  )
}

/* Polaroid card — every card is the same size: a fixed 4:3 image area
   (multi-image moments tile inside it) and a fixed two-line caption slot. */
function MomentCard({ moment, index, onOpen }: { moment: Moment; index: number; onOpen: (m: Moment) => void }) {
  const imgs = moment.images
  const multi = imgs.length > 1
  const tileGrid = imgs.length >= 4 ? "grid-cols-2 grid-rows-2" : imgs.length === 3 ? "grid-cols-3" : "grid-cols-2"
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.3) }}
      onClick={() => onOpen(moment)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen(moment))}
      className="cursor-pointer rounded-sm bg-white p-1.5 pb-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-white/70"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#f0f0f0]">
        {multi ? (
          <div className={`grid h-full w-full gap-0.5 ${tileGrid}`}>
            {imgs.map((src) => (
              <FallbackImage key={src} src={src} alt={moment.caption} imgClassName="h-full w-full object-cover" boxClassName="h-full w-full" />
            ))}
          </div>
        ) : (
          <FallbackImage src={imgs[0]} alt={moment.caption} imgClassName="h-full w-full object-cover" boxClassName="h-full w-full" showLabel />
        )}
      </div>
      <figcaption className="mt-1.5 line-clamp-2 min-h-[2rem] px-1 text-[11.5px] leading-snug text-[#111111]">
        {moment.caption}
      </figcaption>
    </motion.figure>
  )
}

export default function WrappedJournal() {
  const [active, setActive] = useState<Moment | null>(null)

  // Close the popup on Escape, and lock background scroll while it's open.
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null)
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  // Flatten every image (including multi-image moments) for the drifting strip.
  const allImages = WRAPPED_MONTHS.flatMap((m) =>
    m.moments.flatMap((mo) => mo.images.map((src) => ({ src, alt: mo.caption }))),
  )
  const rowA = allImages.filter((_, i) => i % 2 === 0)
  const rowB = allImages.filter((_, i) => i % 2 === 1)

  const totalMonths = WRAPPED_MONTHS.length
  const totalPhotos = allImages.length
  const stats: [number, string][] = [
    [WRAPPED_TOTAL, "Moments"],
    [totalMonths, "Months"],
    [totalPhotos, "Photos"],
  ]

  const activeMonth = active ? WRAPPED_MONTHS.find((m) => m.moments.includes(active))?.label : null

  return (
    <main className="min-h-screen w-full overflow-x-hidden pb-24">
      {/* ── Hero ── */}
      <section className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-10 pt-12 text-center sm:pt-16">
        {/* Masthead */}
        <div className="mb-10 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 sm:text-[11px]">
          <span>Acre · Acrepedia</span>
          <span>Sep — Nov 2026</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-[5.5rem] font-bold leading-[0.8] tracking-tight text-white sm:text-[11rem]"
        >
          2026
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-4 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.45em] text-white/60 sm:text-sm"
        >
          <span className="h-px w-8 bg-white/25 sm:w-12" />
          A year in photos
          <span className="h-px w-8 bg-white/25 sm:w-12" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-7 max-w-md text-sm leading-relaxed text-white/55"
        >
          Three months, one relentless streak — hackathons, workshops, merch drops, and
          late-night builds across Bangkok.
        </motion.p>

        {/* Animated stat row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-10 flex items-center divide-x divide-white/15 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-4"
        >
          {stats.map(([n, label]) => (
            <div key={label} className="flex flex-col items-center px-5 sm:px-9">
              <span className="font-heading text-4xl font-bold leading-none text-white sm:text-5xl">
                <CountUp value={n} />
              </span>
              <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-white/45 sm:text-[10px]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Drifting photo strip (two rows, opposite directions) ── */}
      <div className="relative w-screen -ml-[calc(50vw-50%)] py-2">
        <Marquee pauseOnHover className="[--duration:60s] [--gap:0.75rem]">
          {rowA.map((p, i) => (
            <MarqueePhoto key={`a-${i}-${p.src}`} src={p.src} alt={p.alt} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:60s] [--gap:0.75rem]">
          {rowB.map((p, i) => (
            <MarqueePhoto key={`b-${i}-${p.src}`} src={p.src} alt={p.alt} />
          ))}
        </Marquee>
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent sm:w-32" />
      </div>

      {/* ── Sticky month jumper ── */}
      <div className="sticky top-0 z-30 mt-4 border-y border-white/10 bg-black/85 backdrop-blur-md md:top-14">
        <nav className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-6 py-3 font-mono text-[11px] uppercase tracking-widest">
          {WRAPPED_MONTHS.map((m) => (
            <a
              key={m.key}
              href={`#${m.key}`}
              className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-white/60 transition-colors hover:border-white/50 hover:text-white"
            >
              {m.label}
            </a>
          ))}
        </nav>
      </div>

      {/* ── Month sections (two months side by side, 3 cards per row each) ── */}
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-14 lg:grid-cols-2">
          {WRAPPED_MONTHS.map((month) => (
            <section key={month.key} id={month.key} className="scroll-mt-28 md:scroll-mt-32">
              <div className="mb-5 border-b border-white/10 pb-4">
                <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">{month.label}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{month.blurb}</p>
              </div>

              <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3">
                {month.moments.map((moment, i) => (
                  <MomentCard key={moment.images[0]} moment={moment} index={i} onOpen={setActive} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* ── Outro ── */}
      <section className="mx-auto mt-20 flex max-w-5xl flex-col items-center gap-5 px-6 text-center">
        <h3 className="font-heading text-3xl font-bold text-white sm:text-4xl">See you on-chain in 2027.</h3>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
        >
          Back to the site <ArrowUpRight className="size-4" />
        </Link>
      </section>

      {/* ── Lightbox popup: full photo(s) + full caption ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl sm:flex-row"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-1.5 text-white transition hover:bg-black"
              >
                <X className="size-4" />
              </button>

              {/* Photo side */}
              <div className="flex min-h-0 items-center justify-center bg-[#f0f0f0] p-3 sm:flex-1">
                {active.images.length > 1 ? (
                  <div className="flex max-h-[45vh] w-full flex-col gap-2 overflow-y-auto sm:max-h-[84vh]">
                    {active.images.map((src) => (
                      <FallbackImage key={src} src={src} alt={active.caption} imgClassName="w-full rounded-[3px]" boxClassName="aspect-[4/3] w-full rounded-[3px]" />
                    ))}
                  </div>
                ) : (
                  <FallbackImage
                    src={active.images[0]}
                    alt={active.caption}
                    imgClassName="mx-auto max-h-[45vh] w-auto max-w-full rounded-[3px] object-contain sm:max-h-[84vh]"
                    boxClassName="aspect-[4/3] w-full rounded-[3px]"
                  />
                )}
              </div>

              {/* Detail side */}
              <div className="shrink-0 overflow-y-auto border-t border-black/10 p-5 sm:w-72 sm:border-l sm:border-t-0">
                {activeMonth && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/40">
                    {activeMonth} 2026
                  </p>
                )}
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#111111]">
                  {active.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
