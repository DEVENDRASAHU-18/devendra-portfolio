import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Link2, Mail, MessageSquare, Send, Settings2 } from 'lucide-react'
import SectionHeader from '@/components/SectionHeader'
import { SITE_CONFIG } from '@/data/portfolio'
import type { SocialLinks } from '@/components/SocialLinkDialog'

interface ContactProps {
  links: SocialLinks
  onOpenLinkSettings: (field: 'linkedin' | 'github') => void
}

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

export default function Contact({ links, onOpenLinkSettings }: ContactProps) {
  const reduced = useReducedMotion()
  const [values, setValues] = useState<FormValues>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [draftReady, setDraftReady] = useState(false)
  const [feedback, setFeedback] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const formattedMessage = useMemo(
    () => `Hi Devendra,\n\n${values.message}\n\nBest regards,\n${values.name}\n${values.email}`,
    [values],
  )

  const mailtoDraft = useMemo(() => {
    const subject = values.subject.trim() || 'Portfolio enquiry'
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedMessage)}`
  }, [values.subject, formattedMessage])

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {}
    if (v.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).'
    const email = v.email.trim()
    if (!email) next.email = 'Please enter your email address so Devendra can reply.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = 'Please enter a valid email address, such as name@example.com.'
    if (v.subject.trim().length < 3) next.subject = 'Please add a short subject (at least 3 characters).'
    if (v.message.trim().length < 10) next.message = 'Please write a little more detail (at least 10 characters).'
    return next
  }

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    setDraftReady(false)
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validate({ ...values, [field]: value })[field] }))
    }
  }

  const handleBlur = (field: keyof FormValues) => {
    if (values[field].trim()) {
      const fieldError = validate(values)[field]
      if (fieldError) setErrors((prev) => ({ ...prev, [field]: fieldError }))
    }
  }

  const copyText = async (text: string, kind: 'email' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    if (kind === 'email') {
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } else {
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2200)
    }
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setDraftReady(false)
      setFeedback('Please review the highlighted fields before preparing your message.')
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      })
      return
    }
    setDraftReady(true)
    setFeedback('Your message passed validation. Choose “Open in email app” below to send it — nothing has been sent automatically.')
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          id="contact-title"
          title="LET'S CONNECT"
          meta="Open to conversations"
          description="I'm always open to connecting with people, exploring opportunities, learning from others, and collaborating on interesting ideas."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <motion.div
            className="hairline-card corner-marks flex flex-col justify-between rounded-3xl p-6 sm:p-7"
            initial={reduced ? false : { y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#7C5CFC]/30 bg-[#7C5CFC]/12 text-[#c4b5fd]">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#00D4FF]">Direct · active</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-[#F5F7FA]">Email</h3>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-mono-tech mt-2 block break-all text-sm text-[#00D4FF] underline-offset-4 hover:underline sm:text-base"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#7C5CFC] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#8d72ff]">
                Write an email <Send className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => copyText(SITE_CONFIG.email, 'email')}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-white/12 px-3.5 text-xs font-medium text-[#F5F7FA] hover:bg-white/5"
                aria-live="polite"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-[#00D4FF]" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>
          </motion.div>

          {([
            { key: 'linkedin' as const, title: 'LinkedIn', Icon: Linkedin, url: links.linkedin },
            { key: 'github' as const, title: 'GitHub', Icon: Github, url: links.github },
          ]).map(({ key, title, Icon, url }, idx) => (
            <motion.div
              key={key}
              className="hairline-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              initial={reduced ? false : { y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.06 * (idx + 1) }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-white/[0.04] text-[#F5F7FA]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#A0AAB8]">
                    {url ? 'Profile linked' : 'Editable placeholder'}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-[#F5F7FA]">{title}</h3>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className="font-mono-tech mt-2 block break-all text-sm text-[#00D4FF] underline-offset-4 hover:underline">
                    {url}
                  </a>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#A0AAB8]">
                    No profile URL has been added yet — add yours in config or preview it locally below.
                  </p>
                )}
              </div>
              <div className="mt-7">
                {url ? (
                  <div className="flex flex-wrap gap-2">
                    <a href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-4 text-xs font-semibold text-[#8ceeff] hover:bg-[#00D4FF]/20">
                      Visit {title} <Link2 className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenLinkSettings(key)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-white/12 px-3 text-xs text-[#A0AAB8] hover:bg-white/5 hover:text-white"
                    >
                      <Settings2 className="h-3.5 w-3.5" /> Edit
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLinkSettings(key)}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/[0.03] px-4 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#7C5CFC]/50 hover:bg-[#7C5CFC]/10"
                  >
                    <Settings2 className="h-3.5 w-3.5 text-[#A58DFF]" />
                    Add {title} profile URL
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-5"
            initial={reduced ? false : { y: 22 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/25 bg-[#00D4FF]/10 text-[#00D4FF]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="mt-6 font-display text-3xl font-bold text-[#F5F7FA]">Start a conversation</h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#A0AAB8]">
              Whether it is a student project idea, a learning community, or a simple hello — write a message and prepare it directly for your email app.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#101622]/70 p-5 text-sm leading-relaxed text-[#A0AAB8]">
              <p className="font-semibold text-[#F5F7FA]">How sending works</p>
              <p className="mt-2">
                This site is a static frontend without a mail server. Validating the form prepares a complete email draft for <code className="font-mono-tech text-[#00D4FF]">{SITE_CONFIG.email}</code> — you choose when to send it from your own email client.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={reduced ? false : { y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <form ref={formRef} onSubmit={onSubmit} noValidate className="glass-panel rounded-[2rem] p-6 sm:p-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-[#F5F7FA]">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className="min-h-12 w-full rounded-xl border border-white/12 bg-[#080B12] px-4 text-base text-[#F5F7FA] placeholder:text-[#A0AAB8]/45 transition-colors focus:border-[#7C5CFC] sm:text-sm"
                  />
                  {errors.name && <p id="contact-name-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-[#F5F7FA]">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="min-h-12 w-full rounded-xl border border-white/12 bg-[#080B12] px-4 text-base text-[#F5F7FA] placeholder:text-[#A0AAB8]/45 transition-colors focus:border-[#7C5CFC] sm:text-sm"
                  />
                  {errors.email && <p id="contact-email-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-[#F5F7FA]">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="What would you like to talk about?"
                  className="min-h-12 w-full rounded-xl border border-white/12 bg-[#080B12] px-4 text-base text-[#F5F7FA] placeholder:text-[#A0AAB8]/45 transition-colors focus:border-[#7C5CFC] sm:text-sm"
                />
                {errors.subject && <p id="contact-subject-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-[#F5F7FA]">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-white/12 bg-[#080B12] px-4 py-3.5 text-base text-[#F5F7FA] placeholder:text-[#A0AAB8]/45 transition-colors focus:border-[#7C5CFC] sm:text-sm"
                />
                {errors.message && <p id="contact-message-error" className="mt-2 text-xs text-[#ff9aa8]">{errors.message}</p>}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-2xl border p-4 text-sm leading-relaxed ${
                    draftReady
                      ? 'border-[#00D4FF]/30 bg-[#00D4FF]/[0.08] text-[#d8f8ff]'
                      : 'border-[#ff9aa8]/35 bg-[#ff9aa8]/[0.07] text-[#ffd6dc]'
                  }`}
                >
                  {feedback}
                </div>
              )}

              {draftReady ? (
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={mailtoDraft}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#7C5CFC] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#8d72ff]"
                  >
                    <Send className="h-4 w-4" />
                    Open in email app
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(formattedMessage, 'draft')}
                    className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/14 px-5 text-sm font-semibold text-[#F5F7FA] hover:bg-white/5"
                  >
                    {copiedDraft ? <Check className="h-4 w-4 text-[#00D4FF]" /> : <Copy className="h-4 w-4 text-[#00D4FF]" />}
                    {copiedDraft ? 'Message copied' : 'Copy message'}
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  className="group mt-7 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#7C5CFC] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#8d72ff] active:scale-[0.99] sm:w-auto"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
