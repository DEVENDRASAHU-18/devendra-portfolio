import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/data/portfolio'
import { scrollToHash } from '@/lib/scroll'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.3 })

  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'contact']
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const probeY = window.innerHeight * 0.34
      let current = '#home'
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= probeY) current = `#${id}`
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    closeBtnRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setOpen(false)
    scrollToHash(href)
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#7C5CFC]"
        style={{ scaleX }}
      />
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 transition-all duration-300',
          scrolled ? 'bg-[#080B12]/82 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#home"
            onClick={go('#home')}
            className="group flex min-h-11 items-center gap-3 rounded-lg pr-2"
            aria-label="Devendra Sahu — back to home"
          >
            <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#7C5CFC]/45 bg-[#101622] font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:border-[#00D4FF]/70">
              DS
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-sm font-semibold tracking-tight text-[#F5F7FA]">Devendra Sahu</span>
              <span className="font-mono-tech block text-xs text-[#A0AAB8]">DATA SCIENCE · 2025–2029</span>
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#101622]/75 p-1.5 backdrop-blur-md md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={go(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200',
                    isActive ? 'text-white' : 'text-[#A0AAB8] hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-[#7C5CFC]/45 bg-[#7C5CFC]/18"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hidden min-h-11 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#00D4FF]/45 hover:bg-[#00D4FF]/10 lg:inline-flex"
            >
              Say hello
              <ArrowUpRight className="h-4 w-4 text-[#00D4FF]" />
            </a>
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-white/12 bg-[#101622]/85 text-white transition-colors hover:border-[#7C5CFC]/50 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-20 md:hidden">
            <motion.button
              type="button"
              aria-label="Close menu by tapping outside"
              className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setOpen(false)
                menuTriggerRef.current?.focus()
              }}
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute inset-x-4 top-24 rounded-3xl border border-white/12 bg-[#101622]/97 p-5 shadow-2xl backdrop-blur-2xl"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97, transition: { duration: 0.16 } }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A0AAB8]">Navigate portfolio</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    menuTriggerRef.current?.focus()
                  }}
                  aria-label="Close navigation drawer"
                  className="min-h-11 cursor-pointer rounded-xl border border-white/10 px-4 text-xs font-medium text-[#d5dce8] transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={go(item.href)}
                    className={cn(
                      'flex min-h-12 items-center justify-between rounded-2xl px-4 font-display text-xl font-medium transition-colors',
                      active === item.href ? 'bg-[#7C5CFC]/16 text-white' : 'text-[#A0AAB8] hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-5 flex min-h-12 items-center justify-center rounded-2xl bg-[#7C5CFC] px-4 text-sm font-semibold text-white"
              >
                Email {SITE_CONFIG.email}
              </a>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
