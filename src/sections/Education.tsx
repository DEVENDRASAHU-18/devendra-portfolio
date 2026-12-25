import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Calendar, CheckCircle2, Sparkles, University } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'

export default function Education() {
  const reduced = useReducedMotion()

  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
            id="education-title"
            title="MY EDUCATION"
            meta="2025 → 2029"
            description="A focused academic journey building computer science foundations around a passion for data."
          />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-8">
            <div className="absolute bottom-8 left-[19px] top-4 w-px bg-white/10 " />
            <motion.div
              aria-hidden="true"
              className="absolute bottom-8 left-[19px] top-4 w-px origin-top bg-gradient-to-b from-[#7C5CFC] via-[#00D4FF] to-[#7C5CFC]/25 "
              initial={reduced ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.3, ease: [0.23, 1, 0.32, 1] }}
            />

            <div className="space-y-8">
              <motion.article
                className="relative pl-12 sm:pl-16"
                initial={reduced ? false : { y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
              >
                <span className="absolute left-0 top-1.5 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#101622] sm:h-10 sm:w-10">
                  <BookOpen className="h-4 w-4 text-[#A58DFF]" />
                </span>
                <div className="hairline-card rounded-3xl p-6 sm:p-7">
                  <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A58DFF]">School Education</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                    Navjyoti Vidyalaya
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A0AAB8]">
                    Khariar Road, Odisha · ICSE Board
                  </p>
                </div>
              </motion.article>

              <motion.div
                className="relative pl-12 sm:pl-16"
                initial={reduced ? false : { y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55 }}
              >
                <span className="absolute left-0 top-1.5 grid h-10 w-10 place-items-center rounded-full border border-[#00D4FF]/40 bg-[#0d1622] shadow-[0_0_30px_-4px_rgba(0,212,255,0.5)] sm:h-10 sm:w-10">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF]" />
                </span>
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#00D4FF]">2025 · Academic Batch Begins</p>
                <p className="mt-2 font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                  Started BCA (Honours) in Data Science
                </p>
              </motion.div>

              <motion.article
                className="relative pl-12 sm:pl-16"
                initial={reduced ? false : { y: 26 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="absolute left-0 top-7 grid h-10 w-10 place-items-center rounded-full border border-[#7C5CFC] bg-[#17132e] shadow-[0_0_38px_-4px_rgba(124,92,252,0.85)] sm:h-10 sm:w-10">
                  <University className="h-4 w-4 text-[#c4b5fd]" />
                </span>

                <div className="hairline-card corner-marks rounded-3xl p-6 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#7C5CFC]/40 bg-[#7C5CFC]/14 px-3.5 py-1.5 text-xs font-semibold text-[#ddd3ff]">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-[#7C5CFC]" />
                      Status: Currently Pursuing
                    </span>
                    <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#A0AAB8]">
                      <Calendar className="h-3.5 w-3.5 text-[#00D4FF]" />
                      Academic Batch: 2025–2029
                    </span>
                  </div>

                  <h3 className="mt-7 max-w-2xl font-display text-2xl font-bold leading-tight text-[#F5F7FA] sm:text-4xl">
                    Bachelor of Computer Applications (Honours)
                  </h3>
                  <p className="mt-3 font-display text-lg font-medium text-[#00D4FF] sm:text-xl">
                    Specialization: Data Science
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/10 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A0AAB8]">Institution</p>
                      <p className="mt-1 font-medium text-[#F5F7FA]">Chandigarh University</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#A0AAB8]">Academic Duration</p>
                      <p className="mt-1 font-medium text-[#F5F7FA]">2025–2029 · Expected Graduation 2029</p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0AAB8]">
                    Building a strong foundation in programming, computer science, mathematics, data analytics, and emerging technologies.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2.5" aria-label="Foundation areas described in the degree">
                    {['Programming', 'Computer Science', 'Mathematics', 'Data Analytics', 'Emerging Technologies'].map((tag) => (
                      <span key={tag} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#d5dce8]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>

              <motion.div
                className="relative pl-12 sm:pl-16"
                initial={reduced ? false : { y: 20 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.12 }}
              >
                <span className="absolute left-0 top-1.5 grid h-10 w-10 place-items-center rounded-full border border-dashed border-[#7C5CFC]/55 bg-[#0d1220]">
                  <Sparkles className="h-4 w-4 text-[#A58DFF]" />
                </span>
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A58DFF]">2029 · Expected Graduation</p>
                <p className="mt-2 font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                  Completing the BCA (Honours) journey
                </p>
                <p className="mt-2 max-w-xl text-sm text-[#A0AAB8]">
                  Continuing toward graduation while strengthening practical data skills alongside academics.
                </p>
              </motion.div>
            </div>
          </div>

          <motion.aside
            className="relative lg:col-span-4 lg:pt-6"
            initial={reduced ? false : { y: 28 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-8 lg:sticky lg:top-28">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#7C5CFC]/15 blur-3xl" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-[#0b101c]">
                <div className="absolute inset-2 rounded-xl border border-dashed border-[#7C5CFC]/40" />
                <BookOpen className="h-9 w-9 text-[#00D4FF]" />
              </div>
              <h3 className="mt-7 font-display text-2xl font-semibold text-[#F5F7FA]">Learning in layers</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A0AAB8]">
                Computer science fundamentals, mathematical thinking, and data tools reinforce each other — one semester and one experiment at a time.
              </p>
              <ul className="mt-7 space-y-3.5 border-t border-white/10 pt-6 text-sm text-[#d5dce8]">
                {['Academic foundations in computer science', 'Mathematics & analytical reasoning', 'Hands-on Python and data exploration', 'Preparing for machine learning and data engineering'].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
