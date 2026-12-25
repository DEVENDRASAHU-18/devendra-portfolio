import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Compass, Layers } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import SkillIcon from '@/components/SkillIcon'
import TiltCard from '@/components/TiltCard'
import { SKILLS, SKILL_CATEGORIES, type SkillCategoryId } from '@/data/portfolio'
import { cn } from '@/lib/utils'

type Filter = 'all' | SkillCategoryId

export default function Skills() {
  const [filter, setFilter] = useState<Filter>('all')
  const reduced = useReducedMotion()

  const filtered = useMemo(
    () => (filter === 'all' ? SKILLS : SKILLS.filter((s) => s.category === filter)),
    [filter],
  )

  const categoryTitle = SKILL_CATEGORIES.find((c) => c.id === filter)?.label ?? 'All technologies'

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="skills-title"
          title="MY TECH STACK"
          meta={`${SKILLS.length} tools & topics`}
          description="Languages I am building on, libraries for exploring data, and technologies currently stretching my curiosity."
        />

        <div className="mb-10 flex flex-col items-start gap-4">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex max-w-full flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#101622]/75 p-2 backdrop-blur-md"
          >
            {SKILL_CATEGORIES.map((cat) => {
              const active = filter === cat.id
              const count = cat.id === 'all' ? SKILLS.length : SKILLS.filter((s) => s.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="skills-panel"
                  id={`skill-tab-${cat.id}`}
                  onClick={() => setFilter(cat.id)}
                  className={cn(
                    'relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition-colors duration-200 sm:text-sm',
                    active ? 'text-white' : 'text-[#A0AAB8] hover:bg-white/5 hover:text-white',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-bg"
                      className="absolute inset-0 rounded-xl bg-[#7C5CFC] shadow-[0_10px_26px_-12px_#7C5CFC]"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    />
                  )}
                  <span className="relative z-10">
                    <span className="hidden sm:inline">{cat.label}</span>
                    <span className="sm:hidden">{cat.shortLabel}</span>
                  </span>
                  <span
                    className={cn(
                      'font-mono-tech relative z-10 rounded-md px-1.5 py-0.5 text-xs',
                      active ? 'bg-white/20 text-white' : 'bg-white/5 text-[#A0AAB8]',
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2.5 text-sm text-[#A0AAB8]">
            {filter === 'exploring' ? <Compass className="h-4 w-4 text-[#00D4FF]" /> : <Layers className="h-4 w-4 text-[#7C5CFC]" />}
            <span>Showing <strong className="font-medium text-[#F5F7FA]">{categoryTitle}</strong></span>
          </div>
        </div>

        <motion.div
          id="skills-panel"
          role="tabpanel"
          aria-labelledby={`skill-tab-${filter}`}
          layout={!reduced}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const exploring = skill.category === 'exploring'
              return (
                <motion.article
                  key={skill.name}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                >
                  <TiltCard
                    intensity={7}
                    className={cn(
                      'hairline-card group relative flex h-full min-h-[204px] flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6',
                      exploring && 'border-[#00D4FF]/20 bg-gradient-to-br from-[#102332]/80 to-[#0c1320]/92',
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100',
                        exploring ? 'bg-[#00D4FF]/20' : 'bg-[#7C5CFC]/22',
                      )}
                    />
                    <div className="relative flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          'grid h-12 w-12 place-items-center rounded-2xl border text-[#c4b5fd] shadow-inner transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3',
                          exploring
                            ? 'border-[#00D4FF]/25 bg-[#00D4FF]/10 text-[#00D4FF]'
                            : 'border-[#7C5CFC]/25 bg-[#7C5CFC]/10',
                        )}
                      >
                        <SkillIcon name={skill.icon} className="h-5 w-5" />
                      </span>
                      <span
                        className={cn(
                          'rounded-full border px-2.5 py-1 text-xs font-medium',
                          exploring
                            ? 'border-[#00D4FF]/25 bg-[#00D4FF]/10 text-[#8ceeff]'
                            : 'border-white/10 bg-white/[0.03] text-[#A0AAB8]',
                        )}
                      >
                        {skill.kind}
                      </span>
                    </div>

                    <div className="relative mt-6">
                      <h3 className="font-display text-xl font-semibold text-[#F5F7FA]">{skill.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A0AAB8]">{skill.note}</p>
                    </div>
                  </TiltCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <p className="font-mono-tech mt-8 text-center text-xs leading-relaxed text-[#A0AAB8]">
          Presented honestly — no invented proficiency percentages and no exaggerated expertise claims.
        </p>
      </div>
    </section>
  )
}
