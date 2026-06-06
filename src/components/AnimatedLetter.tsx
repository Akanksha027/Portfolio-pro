import { motion } from 'framer-motion'

interface AnimatedLetterProps {
  char: string
  index: number
  inView: boolean
}

export default function AnimatedLetter({
  char,
  index,
  inView,
}: AnimatedLetterProps) {
  if (char === ' ') return <span> </span>

  return (
    <motion.span
      initial={{ opacity: 0.2 }}
      animate={{ opacity: inView ? 1 : 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.008, ease: 'easeOut' }}
      className="inline-block"
    >
      {char}
    </motion.span>
  )
}
