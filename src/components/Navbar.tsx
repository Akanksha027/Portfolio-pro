import { useLenis } from 'lenis/react'
import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'About', target: '#about-target' },
  { label: 'Projects', target: '#projects-target' },
  { label: 'Skills', target: '#skills-target' },
  { label: 'Contact', target: '#contact-target' },
]

export default function Navbar() {
  const lenis = useLenis()

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault()
    const offset = -window.innerHeight * 0.15
    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.5 })
    } else {
      const targetEl = document.querySelector(target) as HTMLElement
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }
  }

  return (
    <motion.nav
      className="fixed top-10 left-1/2 z-[100] bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3"
      initial={{ x: '-50%', y: -50, opacity: 0 }}
      animate={{ x: '-50%', y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <ul className="flex items-center gap-6 md:gap-10">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <a
              href={link.target}
              onClick={(e) => handleScroll(e, link.target)}
              className="text-[10px] md:text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors duration-300 font-medium"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}
