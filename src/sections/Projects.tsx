import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Github, Sparkles } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import SceneAnchor from '@/components/SceneAnchor'
import { SITE_CONFIG } from '@/data/portfolio'
import { scrollToHash } from '@/lib/scroll'

export default function Projects() {
  const reduced = useReducedMotion()
  const projects = SITE_CONFIG.projects

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="projects-title"
          title="PROJECTS"
          meta={projects.length === 0 ? 'Workspace open' : `${projects.length} published`}
        />

        {projects.length === 0 ? (
          <motion.div
            initial={reduced ? false : { y: 28 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
            className="glass-panel corner-marks relative overflow-hidden rounded-[2rem]"
          >
            <div className="pointer-events-none absolute inset-0 tech-grid-fade opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
            <div className="relative grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="p-7 sm:p-12 lg:col-span-7 lg:p-14">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7C5CFC]/30 bg-[#7C5CFC]/10 px-3.5 py-1.5 text-xs font-medium text-[#d4c8ff]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A58DFF]" />
                  In the learning lab
                </div>

                <h3 className="mt-7 max-w-xl font-display text-3xl font-bold leading-[1.1] text-[#F5F7FA] sm:text-5xl">
                  Something Exciting Is in the Works.
                </h3>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0AAB8] sm:text-lg">
                  Currently learning, experimenting, and building my skills. My projects will be showcased here soon.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#skills"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToHash('#skills')
                    }}
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-[#7C5CFC] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#8d72ff]"
                  >
                    Explore My Skills
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                  <span className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#A0AAB8]">
                    <Code2 className="h-4 w-4 text-[#00D4FF]" />
                    Ready for real builds
                  </span>
                </div>
              </div>

              <div className="relative border-t border-white/10 bg-[#090e18]/40 lg:col-span-5 lg:border-l lg:border-t-0">
                <div className="pointer-events-none flex items-center justify-between px-6 pt-5">
                  <span className="font-mono-tech text-xs text-[#A0AAB8]">lab://building-in-progress</span>
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#7C5CFC]" />
                    <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </span>
                </div>
                <SceneAnchor id="projects-scene" variant="projects" className="h-[310px] w-full sm:h-[380px]" />
                <p className="font-mono-tech pb-6 text-center text-xs tracking-[0.16em] text-[#A0AAB8]">
                  NO SAMPLE PROJECTS · REAL WORK ONLY
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Future-ready showcase: populated solely from SITE_CONFIG.projects */
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="hairline-card flex flex-col overflow-hidden rounded-3xl">
                {project.imageUrl && (
                  <img src={project.imageUrl} alt={project.title} width={800} height={450} loading="lazy" className="aspect-video w-full object-cover" />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-[#A0AAB8]">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-[#d5dce8]">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#00D4FF] hover:underline">
                        <Github className="h-4 w-4" /> Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#A58DFF] hover:underline">
                        Live project <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
