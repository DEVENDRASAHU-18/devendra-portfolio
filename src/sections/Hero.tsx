import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, GitBranch } from 'lucide-react'
import SceneAnchor from '@/components/SceneAnchor'
import { SITE_CONFIG } from '@/data/portfolio'
import { scrollToHash } from '@/lib/scroll'

export default function Hero() {
  const reduced = useReducedMotion()
  const manualCapture = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('t')
  const skipEntrance = Boolean(reduced) || manualCapture

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-28 sm:pt-32 lg:pb-10">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        <motion.div
          className="relative z-10 lg:col-span-6 xl:col-span-6"
          initial={skipEntrance ? false : { y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/[0.06] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#d8f8ff]">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
              </span>
              BCA (Hons.) Data Science · Chandigarh University
            </span>
          </div>

          <h1 id="hero-title" className="font-display text-[3.25rem] font-bold uppercase leading-[0.94] tracking-[-0.055em] text-[#F5F7FA] sm:text-7xl xl:text-[6.15rem]">
            <motion.span
              className="block"
              initial={skipEntrance ? false : { y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              HI, I&apos;M
            </motion.span>
            <motion.span
              className="block text-[#F5F7FA]"
              initial={skipEntrance ? false : { y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
            >
              DEVENDRA<span className="text-[#7C5CFC]">.</span>
            </motion.span>
          </h1>

          <motion.p
            aria-label="DATA SCIENCE STUDENT | EXPLORING THE POWER OF DATA"
            className="font-mono-tech mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-[#d8deeb] sm:text-[13px]"
            initial={skipEntrance ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            <span>Data Science Student</span>
            <span className="text-[#7C5CFC]" aria-hidden="true">|</span>
            <span className="text-[#00D4FF]">Exploring the Power of Data</span>
          </motion.p>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A0AAB8] sm:text-lg"
            initial={skipEntrance ? false : { y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            Exploring data, discovering insights, and continuously learning to turn knowledge into meaningful solutions.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={skipEntrance ? false : { y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#skills')
              }}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#7C5CFC] px-6 text-sm font-semibold text-white shadow-[0_16px_40px_-18px_rgba(124,92,252,0.9)] transition-all duration-200 hover:bg-[#8d72ff] hover:shadow-[0_20px_48px_-16px_rgba(124,92,252,1)] active:scale-[0.98]"
            >
              Explore My Skills
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border border-white/14 bg-[#101622]/70 px-6 text-sm font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-200 hover:border-[#00D4FF]/45 hover:bg-[#00D4FF]/[0.07] active:scale-[0.98]"
            >
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#A0AAB8]"
            initial={skipEntrance ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            <span><strong className="font-medium text-[#F5F7FA]">Based in</strong> {SITE_CONFIG.location}</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span><strong className="font-medium text-[#F5F7FA]">Batch</strong> {SITE_CONFIG.batch}–{SITE_CONFIG.graduation}</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-10 lg:col-span-6 xl:col-span-6"
          initial={skipEntrance ? false : { scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="pointer-events-none absolute inset-x-4 top-2 z-10 flex items-start justify-between sm:inset-x-6 sm:top-4">
              <div className="rounded-lg border border-white/10 bg-[#080B12]/65 px-3 py-2 backdrop-blur-md">
                <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#00D4FF]">3D Data Universe</p>
                <p className="mt-0.5 hidden text-xs text-[#A0AAB8] sm:block">Move cursor to tilt</p>
              </div>
            </div>

            <SceneAnchor id="hero-scene" variant="hero" heroMode="orbit" className="h-[360px] w-full sm:h-[470px] lg:h-[585px]" />
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => scrollToHash('#about')}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#A0AAB8] transition-colors hover:text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-[#00D4FF]/50">
              <ArrowDown className="h-3.5 w-3.5 text-[#00D4FF]" />
            </span>
            Scroll to discover
          </button>
          <span className="font-mono-tech hidden items-center gap-2 text-xs text-[#A0AAB8] sm:inline-flex">
            <GitBranch className="h-3.5 w-3.5 text-[#7C5CFC]" />
            Curiosity → Data → Insight
          </span>
        </div>
      </div>
    </section>
  )
}
