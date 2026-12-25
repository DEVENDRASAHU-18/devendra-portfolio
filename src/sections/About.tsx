import { Suspense, lazy, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Box, Building2, CalendarDays, GraduationCap, Hand, Milestone } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import TiltCard from '@/components/TiltCard'
import { SITE_CONFIG } from '@/data/portfolio'
import modelUrl from '@/assets/devendra-body.glb?url'
import posterUrl from '@/assets/devendra-cutout.png'

const AvatarModel3D = lazy(() => import('@/components/three/AvatarModel3D'))

const INFO_CARDS = [
  { icon: GraduationCap, title: 'BCA (Hons.) — Data Science', detail: 'Degree & specialization', accent: 'text-[#A58DFF]' },
  { icon: Building2, title: 'Chandigarh University — Education', detail: 'Academic institution', accent: 'text-[#00D4FF]' },
  { icon: CalendarDays, title: '2025 — Academic Batch', detail: 'Batch of 2025', accent: 'text-[#00D4FF]' },
  { icon: Milestone, title: '2029 — Expected Graduation', detail: 'Target completion year', accent: 'text-[#A58DFF]' },
]

const ANGLE_LABELS = ['Front view', 'Left 3/4 view', 'Right 3/4 view', 'Back view']
const ANGLE_SHORT = ['Front', 'Left 3/4', 'Right 3/4', 'Back']

function PosterFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <img src={posterUrl} alt="" className="h-[88%] w-auto max-w-[92%] object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)]" />
    </div>
  )
}

export default function About() {
  const reduced = useReducedMotion()
  const [viewAngle, setViewAngle] = useState(0)

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="about-title"
          title="ABOUT ME"
          meta="Curious by design"
          description="Technology, programming, and the quiet satisfaction of finding a signal inside a noisy dataset."
        />

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0"
            initial={reduced ? false : { y: 28 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(124,92,252,0.24),transparent_62%)] blur-xl" />

            {/* Interactive 3D full-body model */}
            <div className="corner-marks relative z-10 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#101622] shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden tech-grid-fade">
                <Suspense fallback={<PosterFallback />}>
                  <AvatarModel3D
                    modelUrl={modelUrl}
                    posterUrl={posterUrl}
                    viewAngle={viewAngle}
                    className="absolute inset-0 h-full w-full"
                  />
                </Suspense>

                <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#080B12]/78 px-2.5 py-1.5 text-xs uppercase tracking-wider text-[#d8f8ff] backdrop-blur-md">
                    <Box className="h-3.5 w-3.5 text-[#00D4FF]" />
                    3D body model
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]" />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-x-3 gap-y-1 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/40 to-transparent px-5 pb-4 pt-14">
                  <div>
                    <p className="font-display text-xl font-semibold text-[#F5F7FA]">{SITE_CONFIG.name}</p>
                    <p className="text-xs text-[#A0AAB8]">Data Science · {SITE_CONFIG.location}</p>
                  </div>
                  <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] text-[#A0AAB8]">
                    <Hand className="h-3.5 w-3.5 text-[#00D4FF]" />
                    Drag to rotate
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 bg-[#0c121e] p-3.5">
                <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Choose 3D model viewing angle">
                  {ANGLE_LABELS.map((label, i) => {
                    const active = viewAngle === i
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setViewAngle(i)}
                        aria-pressed={active}
                        aria-label={`Show 3D model: ${label}`}
                        className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF] ${
                          active
                            ? 'bg-[#7C5CFC] text-white shadow-[0_8px_24px_-10px_#7C5CFC]'
                            : 'border border-white/10 bg-white/[0.02] text-[#A0AAB8] hover:border-[#00D4FF]/40 hover:text-white'
                        }`}
                      >
                        {ANGLE_SHORT[i]}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#A0AAB8]">
              3D model built from your photo with no background, rendered in real time. Drag horizontally to rotate 360° or use the view buttons. The lower body below the waist was reconstructed to complete the figure.
            </p>
          </motion.div>

          <div className="relative z-10 lg:col-span-7">
            <motion.div
              initial={reduced ? false : { y: 26 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-5 text-base leading-[1.8] text-[#c4ccd8] sm:text-[17px]"
            >
              <p className="font-display text-xl leading-relaxed text-[#F5F7FA] sm:text-2xl">
                I&apos;m Devendra Sahu, currently pursuing BCA (Hons.) in Data Science at Chandigarh University.
              </p>
              <p>
                I am interested in understanding how data works, how it can reveal meaningful insights, and how technology can help solve real-world problems.
              </p>
              <p>
                I enjoy learning programming, exploring new technologies, experimenting with ideas, and continuously improving my skills.
              </p>
              <p>
                I believe in learning by doing and developing practical knowledge alongside academics.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INFO_CARDS.map((card, index) => {
                const Icon = card.icon
                return (
                  <motion.div
                    key={card.title}
                    initial={reduced ? false : { y: 20 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <TiltCard intensity={4} className="hairline-card h-full rounded-2xl p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <span className={`grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] ${card.accent}`}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono-tech text-xs text-[#A0AAB8]">{card.detail}</span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#F5F7FA]">{card.title}</h3>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
