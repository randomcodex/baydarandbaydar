import type { Variants } from 'framer-motion'

export interface WordRevealVariants {
  container: Variants
  item: Variants
  words: Variants
  word: Variants
}

export const getWordRevealVariants = (reducedMotion: boolean): WordRevealVariants => ({
  container: {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reducedMotion ? 0 : 0.16 },
    },
  },
  item: {
    hidden: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.55, ease: 'easeOut' },
    },
  },
  words: {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : 0.04,
        staggerChildren: reducedMotion ? 0 : 0.055,
      },
    },
  },
  word: {
    hidden: {
      opacity: reducedMotion ? 1 : 0,
      y: reducedMotion ? 0 : 26,
      filter: reducedMotion ? 'blur(0px)' : 'blur(5px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: reducedMotion ? 0 : 0.7, ease: 'easeOut' },
    },
  },
})
