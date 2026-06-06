import { useRef } from 'react'
import { useInView } from 'framer-motion'
import WordsPullUpMultiStyle from './WordsPullUpMultiStyle'
import AnimatedLetter from './AnimatedLetter'

const ABOUT_TEXT =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals, pushing the boundaries of what web and app development can feel like.'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-20% 0px -20% 0px' })

  const chars = ABOUT_TEXT.split('')

  return (
    <section
      id="about"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="bg-[#101010] py-10 md:py-16 px-4 md:px-6 h-full flex flex-col justify-center"
    >
      <div
        className="max-w-6xl mx-auto w-full rounded-2xl md:rounded-[2rem] px-8 md:px-16 py-12 md:py-20 text-center flex flex-col justify-center"
        style={{ background: '#101010' }}
      >
        {/* Label */}
        <p
          className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-primary mb-6 md:mb-10"
          style={{ opacity: 0.7 }}
        >
          Visual arts
        </p>

        {/* Main heading — mixed styles */}
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] mb-8 md:mb-10">
          <WordsPullUpMultiStyle
            containerClassName="justify-center"
            segments={[
              { text: 'I am Akanksha Singh,', className: 'font-normal text-primary' },
              {
                text: 'a self-taught developer.',
                className: 'font-serif italic font-normal text-primary',
              },
              {
                text: 'I have skills in design systems, motion, and narrative engineering.',
                className: 'font-normal text-primary',
              },
            ]}
          />
        </div>

        {/* Scroll-linked character reveal */}
        <p
          className="text-xs sm:text-sm md:text-base font-light max-w-2xl mx-auto leading-loose"
          style={{ color: '#DEDBC8' }}
        >
          {chars.map((char, i) => (
            <AnimatedLetter
              key={i}
              char={char}
              index={i}
              inView={inView}
            />
          ))}
        </p>
      </div>
    </section>
  )
}
