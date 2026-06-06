import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'

const CARD_EASE = [0.22, 1, 0.36, 1] as const

const CARDS = [
  {
    id: 'ai-agent',
    title: 'AI Research Paper Gen Agent',
    category: 'AI / Research Tools',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    link: '#', // The user will provide the link later
  },
  {
    id: 'lufasi',
    title: 'Lufasi Lodges',
    category: 'Hospitality / Branding',
    image: 'https://images.unsplash.com/photo-1549144487-1649f8725807?q=80&w=800&auto=format&fit=crop',
    link: '#', // The user will provide the link later
  },
]

function ProjectCard({ card, index }: { card: typeof CARDS[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.a
      href={card.link}
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      className="block rounded-2xl md:rounded-[2rem] overflow-hidden group cursor-pointer border border-white/5"
      style={{ background: '#1a1a1a' }}
      initial={{ y: 30, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: CARD_EASE }}
    >
      <div className="h-[250px] sm:h-[300px] md:h-[400px] w-full overflow-hidden relative bg-[#111]">
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="text-xl sm:text-2xl font-medium text-white mb-2">{card.title}</h3>
        <p className="text-sm md:text-base text-gray-400 font-light">{card.category}</p>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-black py-20 md:py-32 px-4 md:px-6 relative"
    >
      {/* Subtle noise */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal mb-2">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'Studio-grade workflows for visionary creators.',
                className: 'text-primary',
              },
            ]}
          />
        </div>
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'Built for pure vision. Powered by art.',
                className: 'text-gray-500',
              },
            ]}
            delayOffset={0.25}
          />
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto relative z-10">
        {CARDS.map((card, i) => (
          <ProjectCard key={card.id} card={card} index={i} />
        ))}
      </div>
    </section>
  )
}
