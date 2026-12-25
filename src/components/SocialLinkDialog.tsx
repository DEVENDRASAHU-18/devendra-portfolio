import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Link2, X } from 'lucide-react'

export interface SocialLinks {
  linkedin: string
  github: string
}

interface Props {
  open: boolean
  initialField: 'linkedin' | 'github'
  links: SocialLinks
  onSave: (links: SocialLinks) => void
  onClose: () => void
}

export function validateSocialUrl(value: string, platform: 'linkedin' | 'github') {
  const trimmed = value.trim()
  if (!trimmed) return { ok: true, normalized: '' }
  try {
    const url = new URL(trimmed)
    const host = url.hostname.replace(/^www\./, '')
    const expected = platform === 'linkedin' ? 'linkedin.com' : 'github.com'
    if (url.protocol !== 'https:' || (host !== expected && !host.endsWith(`.${expected}`))) {
      return { ok: false, error: `Please enter an https://${expected} profile URL, or leave it blank.` }
    }
    return { ok: true, normalized: url.toString() }
  } catch {
    return { ok: false, error: `Enter a complete URL starting with https:// (for example https://${platform === 'linkedin' ? 'www.linkedin.com/in/your-handle' : 'github.com/your-handle'}).` }
  }
}

export default function SocialLinkDialog({ open, initialField, links, onSave, onClose }: Props) {
  const [linkedin, setLinkedin] = useState(links.linkedin)
  const [github, setGithub] = useState(links.github)
  const [errors, setErrors] = useState<{ linkedin?: string; github?: string }>({})
  const linkedinRef = useRef<HTMLInputElement>(null)
  const githubRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    setLinkedin(links.linkedin)
    setGithub(links.github)
    setErrors({})
    const previousFocus = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => {
      if (initialField === 'github') githubRef.current?.focus()
      else linkedinRef.current?.focus()
    }, 40)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, input, a[href]'),
        ).filter((el) => !el.hasAttribute('disabled'))
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      previousFocus?.focus?.()
    }
  }, [open, initialField, links.linkedin, links.github, onClose])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const li = validateSocialUrl(linkedin, 'linkedin')
    const gh = validateSocialUrl(github, 'github')
    if (!li.ok || !gh.ok) {
      setErrors({ linkedin: li.error, github: gh.error })
      return
    }
    onSave({ linkedin: li.normalized || '', github: gh.normalized || '' })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="social-dialog-title"
            aria-describedby="social-dialog-desc"
            className="relative w-full max-w-lg rounded-3xl border border-white/12 bg-[#101622] p-6 shadow-2xl sm:p-8"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#7C5CFC]/35 bg-[#7C5CFC]/10 px-3 py-1 text-xs font-medium text-[#c9baff]">
                  <Link2 className="h-3.5 w-3.5" />
                  Profile link settings
                </div>
                <h3 id="social-dialog-title" className="font-display text-2xl font-semibold text-[#F5F7FA]">
                  Add your profile URLs
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close profile link settings"
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/10 text-[#A0AAB8] transition-colors hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p id="social-dialog-desc" className="mt-3 text-sm leading-relaxed text-[#A0AAB8]">
              Nothing is guessed here. URLs added below are saved only in this browser for previewing. For permanent links on every device, edit <code className="font-mono-tech text-[#00D4FF]">linkedinUrl</code> and <code className="font-mono-tech text-[#00D4FF]">githubUrl</code> in <code className="font-mono-tech text-[#00D4FF]">src/data/portfolio.ts</code>.
            </p>

            <form onSubmit={submit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="linkedin-url-input" className="mb-2 block text-sm font-medium text-[#F5F7FA]">LinkedIn profile URL</label>
                <input
                  ref={linkedinRef}
                  id="linkedin-url-input"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://www.linkedin.com/in/your-handle"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  aria-invalid={Boolean(errors.linkedin)}
                  aria-describedby={errors.linkedin ? 'linkedin-url-error' : undefined}
                  className="min-h-12 w-full rounded-xl border border-white/12 bg-[#080B12] px-4 text-sm text-[#F5F7FA] placeholder:text-[#A0AAB8]/50 focus:border-[#7C5CFC]"
                />
                {errors.linkedin && <p id="linkedin-url-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.linkedin}</p>}
              </div>
              <div>
                <label htmlFor="github-url-input" className="mb-2 block text-sm font-medium text-[#F5F7FA]">GitHub profile URL</label>
                <input
                  ref={githubRef}
                  id="github-url-input"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://github.com/your-handle"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  aria-invalid={Boolean(errors.github)}
                  aria-describedby={errors.github ? 'github-url-error' : undefined}
                  className="min-h-12 w-full rounded-xl border border-white/12 bg-[#080B12] px-4 text-sm text-[#F5F7FA] placeholder:text-[#A0AAB8]/50 focus:border-[#7C5CFC]"
                />
                {errors.github && <p id="github-url-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.github}</p>}
              </div>
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setLinkedin('')
                    setGithub('')
                    onSave({ linkedin: '', github: '' })
                    onClose()
                  }}
                  className="min-h-11 cursor-pointer rounded-xl px-4 text-sm font-medium text-[#A0AAB8] transition-colors hover:bg-white/5 hover:text-white"
                >
                  Clear placeholders
                </button>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-11 flex-1 cursor-pointer rounded-xl border border-white/12 px-5 text-sm font-medium text-[#F5F7FA] hover:bg-white/5 sm:flex-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7C5CFC] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8c71ff] sm:flex-none inline-flex"
                  >
                    Save links
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
