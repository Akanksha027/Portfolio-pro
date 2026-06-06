import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'

const EASE = [0.16, 1, 0.3, 1] as const

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="contact"
      className="bg-black py-16 md:py-24 px-6 md:px-12 flex-1 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <motion.p
              className="text-[10px] md:text-xs uppercase tracking-[0.2em] mb-6 md:mb-10 text-primary/70"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Let's connect
            </motion.p>
            
            <div
              className="font-medium tracking-[-0.04em] mb-8 md:mb-12"
              style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 0.95 }}
            >
              <WordsPullUpMultiStyle
                segments={[
                  { text: "Let's build", className: 'text-[#E1E0CC] block' },
                  { text: 'something', className: 'font-serif italic text-primary' },
                  { text: ' extraordinary.', className: 'text-[#E1E0CC]' },
                ]}
              />
            </div>
            
            <motion.p
              className="text-sm md:text-base lg:text-lg font-light max-w-md leading-relaxed"
              style={{ color: 'rgba(222,219,200,0.6)' }}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            >
              Whether you have a fully formed idea or just a spark of inspiration, I'm always open to discussing new projects and creative collaborations.
            </motion.p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col justify-center lg:pl-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="flex flex-col gap-12"
            >
              {/* Email */}
              <div className="group">
                <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/30 mb-4">Email</p>
                <a
                  href="mailto:akankshasingh0085@gmail.com"
                  className="inline-flex items-center gap-3 text-xl sm:text-2xl lg:text-3xl text-[#E1E0CC] transition-colors hover:text-primary font-medium whitespace-nowrap"
                >
                  <span className="relative">
                    akankshasingh0085@gmail.com
                    <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-primary transition-all duration-500 group-hover:w-full" />
                  </span>
                  <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-primary" />
                </a>
              </div>
              
              {/* Socials */}
              <div>
                <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/30 mb-5">Socials</p>
                <div className="flex flex-col gap-4">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm md:text-base text-[#E1E0CC]/80 hover:text-primary transition-colors group/link w-fit"
                    >
                      <span className="relative font-medium">
                        {link.label}
                        <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-primary transition-all duration-300 group-hover/link:w-full" />
                      </span>
                      <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
