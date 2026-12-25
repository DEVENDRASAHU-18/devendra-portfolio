import Navbar from '@/components/Navbar'
import Hero from '@/sections/Hero'
import About from '@/sections/About'
import Education from '@/sections/Education'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import Learning from '@/sections/Learning'
import Interests from '@/sections/Interests'
import Contact from '@/sections/Contact'
import Footer from '@/sections/Footer'

export default function App() {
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
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
