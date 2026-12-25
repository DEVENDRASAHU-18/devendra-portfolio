import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  id?: string
  title: string
  meta: string
  description?: string
  action?: ReactNode
}

export default function SectionHeader({ id, title, meta, description, action }: SectionHeaderProps) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
      className="mb-12 border-b border-white/10 pb-8 md:mb-16 md:pb-10"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 id={id} className="font-display text-4xl font-bold uppercase tracking-[-0.04em] text-[#F5F7FA] sm:text-5xl lg:text-6xl">
            {title}
            <span className="text-[#7C5CFC]">.</span>
          </h2>
          {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A0AAB8] sm:text-lg">{description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-4 md:justify-end">
          <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-[#A0AAB8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
            {meta}
          </span>
          {action}
        </div>
      </div>
    </motion.div>
  )
}
