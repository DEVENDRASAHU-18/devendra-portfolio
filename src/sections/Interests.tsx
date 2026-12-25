import { motion, useReducedMotion } from 'framer-motion'
import SectionHeader from '@/components/SectionHeader'
import SceneAnchor from '@/components/SceneAnchor'
import { InterestIcon } from '@/components/SkillIcon'
import TiltCard from '@/components/TiltCard'
import { INTERESTS } from '@/data/portfolio'
import { cn } from '@/lib/utils'

export default function Interests() {
  const reduced = useReducedMotion()

  return (
    <section id="interests" aria-labelledby="interests-title" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="interests-title"
          title="BEYOND THE CODE"
          meta="Life outside datasets"
          description="Curiosity is not only for algorithms. These are the experiences and interests that shape my perspective."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {INTERESTS.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                className={cn('col-span-1', item.className)}
                initial={reduced ? false : { y: 22 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: [0.23, 1, 0.32, 1] }}
              >
                <TiltCard
                  intensity={4}
                  className={cn(
                    'hairline-card group h-full overflow-hidden rounded-3xl p-6 sm:p-7',
                    item.id === 'growth' && 'bg-gradient-to-br from-[#151c32]/92 via-[#101622]/95 to-[#0d1e27]/90',
                  )}
                >
                  {item.id === 'growth' ? (
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                      <div className="max-w-2xl">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A58DFF] transition-colors group-hover:border-[#00D4FF]/35 group-hover:text-[#00D4FF]">
                          <InterestIcon name={item.icon} className="h-5 w-5" />
                        </span>
                        <h3 className="mt-5 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A0AAB8] sm:text-base">{item.description}</p>
                      </div>
                      <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[220px] shrink-0" aria-hidden="true">
                        <defs>
                          <linearGradient id="growthBar" x1="0" y1="1" x2="0" y2="0">
                            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.85" />
                          </linearGradient>
                        </defs>
                        {[28, 44, 38, 66, 82, 96].map((h, i) => (
                          <rect key={i} x={12 + i * 34} y={104 - h} width="20" height={h} rx="5" fill="url(#growthBar)" />
                        ))}
                        <path d="M18 74 C 62 68, 96 42, 196 14" fill="none" stroke="#F5F7FA" strokeWidth="2" strokeDasharray="4 5" opacity="0.65" />
                        <circle cx="196" cy="14" r="4" fill="#00D4FF" />
                      </svg>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col justify-between gap-6">
                      <div className="flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A58DFF] transition-colors group-hover:border-[#00D4FF]/35 group-hover:text-[#00D4FF]">
                          <InterestIcon name={item.icon} className="h-5 w-5" />
                        </span>
                        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#7C5CFC]/40 transition-all duration-300 group-hover:w-20" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">{item.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A0AAB8] sm:text-base">{item.description}</p>
                      </div>
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="glass-panel corner-marks relative mt-10 overflow-hidden rounded-[2rem]"
          initial={reduced ? false : { y: 24 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="grid grid-cols-1 items-center md:grid-cols-12">
            <div className="relative z-10 p-7 sm:p-12 md:col-span-8">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00D4FF]">Life philosophy</p>
              <blockquote className="mt-5 font-display text-2xl font-semibold leading-[1.25] text-[#F5F7FA] sm:text-4xl lg:text-[2.65rem]">
                “Keep exploring, keep learning, and keep becoming better than yesterday.”
              </blockquote>
              <p className="mt-5 text-sm text-[#A0AAB8]">— Devendra Sahu</p>
            </div>
            <div className="relative border-t border-white/10 bg-[#0a101c]/50 md:col-span-4 md:border-l md:border-t-0">
              <SceneAnchor id="goals-scene" variant="goals" className="mx-auto h-56 w-full max-w-xs sm:h-64" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
