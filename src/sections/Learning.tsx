import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { LEARNING_TOPICS } from '@/data/portfolio'
import { cn } from '@/lib/utils'

export default function Learning() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduced = useReducedMotion()
  const active = LEARNING_TOPICS[activeIndex]

  const previous = () => setActiveIndex((i) => (i - 1 + LEARNING_TOPICS.length) % LEARNING_TOPICS.length)
  const next = () => setActiveIndex((i) => (i + 1) % LEARNING_TOPICS.length)

  return (
    <section id="learning" aria-labelledby="learning-title" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="learning-title"
          title="ALWAYS LEARNING"
          meta="Curiosity in motion"
          description="An ongoing learning journey — focused on steady practice and understanding rather than arbitrary progress bars."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p id="learning-list-label" className="font-mono-tech mb-4 text-xs uppercase tracking-[0.18em] text-[#A0AAB8]">
              Select a learning thread
            </p>
            <div className="space-y-2.5" role="group" aria-labelledby="learning-list-label">
              {LEARNING_TOPICS.map((topic, index) => {
                const selected = index === activeIndex
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={selected}
                    className={cn(
                      'group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 sm:px-5',
                      selected
                        ? 'border-[#7C5CFC]/60 bg-gradient-to-r from-[#7C5CFC]/20 to-[#101622]/90 shadow-[0_14px_34px_-22px_rgba(124,92,252,0.9)]'
                        : 'border-white/10 bg-[#101622]/60 hover:border-white/20 hover:bg-[#101622]',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={cn(
                          'font-mono-tech grid h-11 w-11 shrink-0 place-items-center rounded-xl border text-xs font-semibold transition-colors',
                          selected
                            ? 'border-[#00D4FF]/45 bg-[#00D4FF]/14 text-[#00D4FF]'
                            : 'border-white/10 bg-white/[0.03] text-[#A0AAB8] group-hover:text-white',
                        )}
                      >
                        {topic.short}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-base font-semibold text-[#F5F7FA] sm:text-lg">{topic.title}</span>
                        <span className="block text-xs text-[#A0AAB8]">{topic.tagNote}</span>
                      </span>
                    </span>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border px-2.5 py-1 text-xs',
                        selected ? 'border-[#7C5CFC]/40 bg-[#7C5CFC]/20 text-[#e5ddff]' : 'border-white/10 text-[#A0AAB8]',
                      )}
                    >
                      {topic.tag}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-7">
            <div className="glass-panel corner-marks overflow-hidden rounded-[2rem] p-5 sm:p-8">
              {/* Interactive orbital selector */}
              <div className="relative mx-auto aspect-square w-full max-w-[420px]" role="group" aria-label="Interactive learning orbit">
                <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="learningCore" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#7C5CFC" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="200" cy="200" r="180" fill="url(#learningCore)" />
                  <circle cx="200" cy="200" r="145" fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 8" />
                  <circle cx="200" cy="200" r="92" fill="none" stroke="rgba(0,212,255,0.2)" />
                  <circle cx="200" cy="200" r="54" fill="rgba(124,92,252,0.1)" stroke="rgba(124,92,252,0.45)" />
                  {LEARNING_TOPICS.map((_, i) => {
                    const angle = (i / LEARNING_TOPICS.length) * Math.PI * 2 - Math.PI / 2
                    const x = 200 + Math.cos(angle) * 145
                    const y = 200 + Math.sin(angle) * 145
                    return <line key={i} x1="200" y1="200" x2={x} y2={y} stroke={i === activeIndex ? 'rgba(0,212,255,0.6)' : 'rgba(255,255,255,0.07)'} strokeWidth={i === activeIndex ? 1.8 : 1} />
                  })}
                </svg>

                <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#7C5CFC]/45 bg-[#0d1220]/92 text-center shadow-[0_0_50px_-10px_rgba(124,92,252,0.65)] backdrop-blur-md">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.short}
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="font-display text-2xl font-bold text-[#F5F7FA]"
                    >
                      {active.short}
                    </motion.span>
                  </AnimatePresence>
                  <span className="font-mono-tech mt-0.5 text-xs uppercase tracking-wider text-[#00D4FF]">Focus</span>
                </div>

                {LEARNING_TOPICS.map((topic, i) => {
                  const angle = (i / LEARNING_TOPICS.length) * Math.PI * 2 - Math.PI / 2
                  const left = 50 + Math.cos(angle) * 36.25
                  const top = 50 + Math.sin(angle) * 36.25
                  const selected = i === activeIndex
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Explore ${topic.title}`}
                      aria-pressed={selected}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      className={cn(
                        'font-mono-tech absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border text-xs font-semibold shadow-lg transition-all duration-200',
                        selected
                          ? 'scale-110 border-[#00D4FF] bg-[#00D4FF] text-[#080B12] shadow-[0_0_26px_rgba(0,212,255,0.65)]'
                          : 'border-white/18 bg-[#131c2e] text-[#d5dce8] hover:border-[#7C5CFC] hover:bg-[#7C5CFC]/30 hover:text-white',
                      )}
                    >
                      {topic.short}
                    </button>
                  )
                })}
              </div>

              <div className="border-t border-white/10 pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                    aria-live="polite"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/10 px-3 py-1 text-xs font-medium text-[#8ceeff]">
                        <ArrowUpRight className="h-3 w-3" />
                        {active.tag}
                      </span>
                      <span className="font-mono-tech text-xs text-[#A0AAB8]">Thread {activeIndex + 1} of {LEARNING_TOPICS.length}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7FA] sm:text-3xl">{active.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-[#d0d7e2]">{active.focus}</p>
                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#A0AAB8]">Why it matters in Data Science</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#c4ccd8]">{active.connection}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={previous}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-white/12 px-4 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#7C5CFC]/50 hover:bg-white/5 sm:text-sm"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#00D4FF]" />
                    Previous topic
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-white/12 px-4 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#7C5CFC]/50 hover:bg-white/5 sm:text-sm"
                  >
                    Next topic
                    <ArrowRight className="h-4 w-4 text-[#00D4FF]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.blockquote
          className="relative mt-10 overflow-hidden rounded-3xl border border-[#7C5CFC]/25 bg-gradient-to-r from-[#7C5CFC]/14 via-[#101622]/90 to-[#00D4FF]/10 p-7 sm:p-10"
          initial={reduced ? false : { y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <Quote className="mb-4 h-7 w-7 text-[#00D4FF]" />
          <p className="max-w-4xl font-display text-xl font-medium leading-relaxed text-[#F5F7FA] sm:text-3xl">
            “Curiosity drives learning. Consistency turns learning into progress.”
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
