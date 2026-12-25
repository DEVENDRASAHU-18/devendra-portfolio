import { useCallback, useState } from 'react'
import Navbar from '@/components/Navbar'
import SocialLinkDialog, { type SocialLinks, validateSocialUrl } from '@/components/SocialLinkDialog'
import { SITE_CONFIG } from '@/data/portfolio'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Education from '@/sections/Education'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import Learning from '@/sections/Learning'
import Interests from '@/sections/Interests'
import Contact from '@/sections/Contact'
import Footer from '@/sections/Footer'


const STORAGE_KEY = 'ds-portfolio-social-links-v1'

function loadInitialLinks(): SocialLinks {
  const defaults: SocialLinks = {
    linkedin: validateSocialUrl(SITE_CONFIG.linkedinUrl, 'linkedin').normalized || '',
    github: validateSocialUrl(SITE_CONFIG.githubUrl, 'github').normalized || '',
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw) as Partial<SocialLinks>
    const li = validateSocialUrl(parsed.linkedin ?? '', 'linkedin')
    const gh = validateSocialUrl(parsed.github ?? '', 'github')
    return {
      linkedin: li.ok ? (li.normalized ?? '') : defaults.linkedin,
      github: gh.ok ? (gh.normalized ?? '') : defaults.github,
    }
  } catch {
    return defaults
  }
}

export default function App() {
  const [links, setLinks] = useState<SocialLinks>(loadInitialLinks)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogField, setDialogField] = useState<'linkedin' | 'github'>('linkedin')

  const openLinkSettings = useCallback((field: 'linkedin' | 'github') => {
    setDialogField(field)
    setDialogOpen(true)
  }, [])

  const closeLinkSettings = useCallback(() => {
    setDialogOpen(false)
  }, [])

  const saveLinks = useCallback((next: SocialLinks) => {
    setLinks(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Browser storage may be disabled; state still updates for this session.
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#7C5CFC] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Ambient background and technical grid behind one shared animation scheduler */}
      <div aria-hidden="true" className="page-grid-bg pointer-events-none fixed inset-0 z-0" />
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Learning />
        <Interests />
        <Contact links={links} onOpenLinkSettings={openLinkSettings} />
      </main>
      <div className="relative z-10">
        <Footer links={links} onOpenLinkSettings={openLinkSettings} />
      </div>

      <SocialLinkDialog
        open={dialogOpen}
        initialField={dialogField}
        links={links}
        onSave={saveLinks}
        onClose={closeLinkSettings}
      />
    </div>
  )
}
