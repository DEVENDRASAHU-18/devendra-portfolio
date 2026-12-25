import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/data/portfolio'
import type { SocialLinks } from '@/components/SocialLinkDialog'
import { scrollToHash } from '@/lib/scroll'

interface FooterProps {
  links: SocialLinks
  onOpenLinkSettings: (field: 'linkedin' | 'github') => void
}

export default function Footer({ links, onOpenLinkSettings }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-[#070A10]/85 py-12 sm:py-14">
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
            {links.linkedin ? (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Devendra Sahu on LinkedIn"
                title="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-[#d5dce8] transition-colors hover:border-[#7C5CFC]/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenLinkSettings('linkedin')}
                aria-label="Configure LinkedIn profile URL placeholder"
                title="LinkedIn profile URL placeholder — click to configure"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-[#A0AAB8] transition-colors hover:border-[#7C5CFC] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            )}
            {links.github ? (
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Devendra Sahu on GitHub"
                title="GitHub"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.03] text-[#d5dce8] transition-colors hover:border-[#7C5CFC]/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenLinkSettings('github')}
                aria-label="Configure GitHub profile URL placeholder"
                title="GitHub profile URL placeholder — click to configure"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-[#A0AAB8] transition-colors hover:border-[#7C5CFC] hover:text-white"
              >
                <Github className="h-4 w-4" />
              </button>
            )}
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

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A0AAB8] sm:flex-row sm:items-center">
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
