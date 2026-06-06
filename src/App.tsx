import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  return (
    <main className="bg-black min-h-screen relative">
      <Navbar />

      <div className="sticky top-0 z-[1] w-full bg-black transform translate-y-0">
        <Hero />
      </div>
      
      <div id="about-target" />
      <div className="sticky top-[15vh] z-[2] w-full bg-[#101010] transform translate-y-0 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] rounded-t-[4rem] md:rounded-t-[6rem] overflow-hidden border-t border-white/10 h-[85vh] overflow-y-auto">
        <About />
      </div>
      
      <div id="projects-target" />
      <div className="sticky top-[15vh] z-[3] w-full bg-black transform translate-y-0 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] rounded-t-[4rem] md:rounded-t-[6rem] overflow-hidden border-t border-white/10 h-[85vh] overflow-y-auto">
        <Projects />
      </div>

      <div id="skills-target" />
      <div className="sticky top-[15vh] z-[4] w-full bg-black transform translate-y-0 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] rounded-t-[4rem] md:rounded-t-[6rem] overflow-hidden border-t border-white/10 h-[85vh] overflow-y-auto">
        <Skills />
      </div>
      
      <div id="contact-target" />
      <div className="sticky top-[15vh] z-[5] w-full bg-black transform translate-y-0 shadow-[0_-20px_50px_rgba(0,0,0,0.8)] rounded-t-[4rem] md:rounded-t-[6rem] overflow-hidden border-t border-white/10 h-[85vh] overflow-y-auto flex flex-col">
        <Contact />
        <footer
          className="text-center py-8 text-[11px] uppercase tracking-[0.08em] mt-auto"
          style={{ color: 'rgba(222,219,200,0.2)' }}
        >
          © 2026 Akanksha Singh &nbsp;·&nbsp; Crafted with code &amp; intent
        </footer>
      </div>
    </main>
  )
}

