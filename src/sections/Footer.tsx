import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/data/portfolio'
import { scrollToHash } from '@/lib/scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-[#070A10]/85 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-[#F5F7FA]">Designed &amp; Built by Devendra Sahu.</p>
            <p className="mt-1.5 text-sm text-[#A0AAB8]">Learning. Building. Growing.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label={`Email ${SITE_CONFIG.email}`}
              title={SITE_CONFIG.email}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-[#d5dce8] transition-colors hover:border-[#7C5CFC]/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Devendra Sahu on LinkedIn"
              title="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-[#d5dce8] transition-colors hover:border-[#7C5CFC]/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Devendra Sahu on GitHub"
              title="GitHub"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-[#d5dce8] transition-colors hover:border-[#7C5CFC]/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToHash('#home')}
              className="ml-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#7C5CFC]/35 bg-[#7C5CFC]/10 px-4 text-xs font-semibold text-[#F5F7FA] transition-colors hover:bg-[#7C5CFC]/22"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 text-[#00D4FF]" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A0AAB8] sm:flex-row sm:items-center">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToHash(item.href)
                }}
                className="inline-flex min-h-8 items-center transition-colors hover:text-[#00D4FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
