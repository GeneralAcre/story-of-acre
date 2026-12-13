"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { X, ArrowUpRight } from "lucide-react"

const STORAGE_KEY = "acre-wrapped-2026-dismissed"

export default function WrappedPopup() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Don't nag on the Wrapped page itself, or if already dismissed.
    if (pathname?.startsWith("/wrapped")) return
    let dismissed = false
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "1"
    } catch {
      /* storage blocked — show anyway */
    }
    if (dismissed) return
    const t = setTimeout(() => setVisible(true), 1200)
    return () => clearTimeout(t)
  }, [pathname])

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, "1")
    } catch {
      /* ignore */
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 z-[60] w-[min(20rem,calc(100vw-2rem))] bottom-[calc(4rem+env(safe-area-inset-bottom)+0.75rem)] md:bottom-5"
        >
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0d0d0d] shadow-2xl">
            {/* Wrapped-style gradient accent strip */}
            <div
              className="h-1.5 w-full"
              style={{ background: "linear-gradient(90deg,#9333ea,#f43f5e,#f59e0b,#16a34a)" }}
            />

            <button
              onClick={dismiss}
              aria-label="Dismiss"
              className="absolute right-2 top-3.5 rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>

            <Link
              href="/wrapped"
              onClick={() => setVisible(false)}
              className="block px-4 pb-4 pt-3.5"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-white/50">
                ✦ New · 2026
              </p>
              <p className="mt-1.5 font-heading text-xl font-bold leading-tight text-white">
                My 2026, in photos
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/60">
                A whole year, month by month — every build, event, and merch drop.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-black transition-transform hover:scale-105">
                View it <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
