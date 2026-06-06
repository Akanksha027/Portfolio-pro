import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MonitorSmartphone, Smartphone } from 'lucide-react'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'

const SKILLS_DATA = [
  {
    title: 'Website Development',
    desc: 'Crafting responsive, high-performance web applications using modern frameworks like React and Next.js. Focused on seamless user experiences, accessibility, and pixel-perfect design.',
    icon: MonitorSmartphone,
  },
  {
    title: 'App Development',
    desc: 'Building intuitive, native-feeling mobile applications with React Native. Delivering smooth animations, cross-platform compatibility, and robust architecture for iOS and Android.',
    icon: Smartphone,
  },
]

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      className="h-full bg-black py-10 md:py-16 px-6 md:px-12 relative flex flex-col justify-center"
    >
      {/* Subtle noise from the theme */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col h-full justify-center">
        
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <motion.p
            className="text-[10px] md:text-xs uppercase tracking-[0.2em] mb-4 text-primary/70"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Capabilities
          </motion.p>
          <div
            className="font-medium tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 0.95 }}
          >
            <WordsPullUpMultiStyle
              containerClassName="justify-start"
              segments={[
                { text: 'My core', className: 'text-[#E1E0CC]' },
                { text: ' expertise.', className: 'font-serif italic text-primary' },
              ]}
            />
          </div>
        </div>

        {/* Expansive Row Layout */}
        <div ref={ref} className="flex flex-col w-full border-t border-white/10 mt-4">
          {SKILLS_DATA.map((skill, i) => (
            <motion.div
              key={i}
              className="flex flex-col lg:flex-row gap-6 lg:gap-16 py-8 md:py-10 border-b border-white/10 group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 + 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Left Side: Number & Icon */}
              <div className="lg:w-1/3 flex flex-row lg:flex-col justify-between items-start lg:pr-8">
                <div className="text-primary/50 text-xs md:text-sm tracking-[0.2em] font-mono order-2 lg:order-1 mt-4 lg:mt-0">
                  0{i + 1}
                </div>
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center text-primary transition-transform duration-700 group-hover:scale-110 group-hover:bg-primary/10 order-1 lg:order-2">
                  <skill.icon strokeWidth={1} className="w-8 h-8 md:w-10 md:h-10" />
                </div>
              </div>
              
              {/* Right Side: Title & Desc */}
              <div className="lg:w-2/3 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-normal text-[#E1E0CC] mb-4 md:mb-6 transition-colors duration-500 group-hover:text-white tracking-tight">
                  {skill.title}
                </h3>
                <p
                  className="text-base md:text-xl font-light leading-relaxed max-w-2xl"
                  style={{ color: 'rgba(222,219,200,0.6)' }}
                >
                  {skill.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
