import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import WordsPullUp from './WordsPullUp'

const NAV_LINKS = [
  { label: 'Our story', href: '#about' },
  { label: 'Collective', href: '#projects' },
  { label: 'Workshops', href: '#projects' },
  { label: 'Programs', href: '#projects' },
  { label: 'Inquiries', href: '#contact' },
]

const EASE = [0.16, 1, 0.3, 1] as const

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const lenis = useLenis()

  const handleScrollToProjects = () => {
    const target = '#projects-target'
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
    <section id="hero" className="h-screen p-4 md:p-6 relative">
      <div
        ref={ref}
        className="h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative"
      >
        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-[1]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
            type="video/mp4"
          />
        </video>

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-[3]" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/30 via-transparent to-black/60" />


        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 z-[5] grid grid-cols-12 px-5 md:px-8 pb-6 md:pb-10">
          {/* Heading — left 8 cols */}
          <div className="col-span-12 lg:col-span-8">
            <h1
              className="font-medium leading-[0.85] tracking-[-0.07em] relative"
              style={{
                fontSize: 'clamp(3rem, 14vw, 15rem)',
                color: '#E1E0CC',
              }}
            >
              <span className="relative inline-block">
                <WordsPullUp text="Akanksha" delayOffset={0} />
              </span>
              <br />
              <span className="relative inline-block">
                <WordsPullUp text="Singh" delayOffset={0.12} />

              </span>
            </h1>
          </div>

          {/* Right column — 4 cols */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end gap-5 pb-1 pt-4 lg:pt-0">
            <motion.p
              className="text-xs sm:text-sm md:text-base font-light"
              style={{ color: 'rgba(222,219,200,0.7)', lineHeight: 1.2 }}
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            >
              Akanksha is a full-stack web & mobile developer who transforms
              ideas into polished digital experiences, building high-performance
              web applications with Next.js and intuitive mobile apps with
              React Native—where design, technology, and creativity work as one.
            </motion.p>

            <motion.button
              className="group inline-flex items-center gap-2 bg-primary rounded-full pl-5 pr-1 py-1 self-start transition-all duration-200 hover:gap-3"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
              onClick={handleScrollToProjects}
            >
              <span className="text-sm sm:text-base font-medium text-black">
                View the projects
              </span>
              <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <ArrowRight className="text-primary w-4 h-4" />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
