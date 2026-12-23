import { Fragment, useMemo } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { getWordRevealVariants } from './wordRevealVariants'
import './WordRevealText.scss'

export interface WordRevealTextProps {
  text: string
  containerVariants?: Variants
  wordVariants?: Variants
  italicPhrases?: string[]
  reveal?: boolean
  className?: string
}

export const WordRevealText = ({
  text,
  containerVariants,
  wordVariants,
  italicPhrases = [],
  reveal = false,
  className = '',
}: WordRevealTextProps) => {
  const reducedMotion = useReducedMotion() ?? false
  const revealVariants = useMemo(() => getWordRevealVariants(reducedMotion), [reducedMotion])
  const words = text.trim().split(/\s+/).filter(Boolean)
  const normalizeWord = (word: string) =>
    word
      .replace(/[.,;:!?]/g, '')
      .replace(/[’']s$/i, '')
      .toLowerCase()
  const normalizedWords = words.map(normalizeWord)
  const italicizedIndexes = new Set<number>()

  for (const phrase of italicPhrases) {
    const phraseWords = phrase.trim().split(/\s+/).map(normalizeWord)

    if (phraseWords.length === 0) continue

    for (let start = 0; start <= normalizedWords.length - phraseWords.length; start += 1) {
      if (phraseWords.every((word, offset) => normalizedWords[start + offset] === word)) {
        phraseWords.forEach((_, offset) => italicizedIndexes.add(start + offset))
      }
    }
  }

  return (
    <motion.span
      className={`word-reveal__sequence ${className}`.trim()}
      variants={containerVariants ?? revealVariants.words}
      initial={reveal ? 'hidden' : undefined}
      animate={reveal ? 'visible' : undefined}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {italicizedIndexes.has(index) ? (
            <motion.em className='word-reveal__word' variants={wordVariants ?? revealVariants.word}>
              {word}
            </motion.em>
          ) : (
            <motion.span
              className='word-reveal__word'
              variants={wordVariants ?? revealVariants.word}
            >
              {word}
            </motion.span>
          )}
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.span>
  )
}
