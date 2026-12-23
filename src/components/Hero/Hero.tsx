import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getHeroRevealVariants } from '../../animations'
import { Container } from '@ui/Container'
import { WordRevealText } from '@ui/WordRevealText'
import { useBackgroundImage } from '@hooks/useBackgroundImage'
import { ImageDescriptionCaption } from '@components/ImageDescriptionCaption'
import './Hero.scss'
import { useEffect, useMemo, useState } from 'react'

export interface HeroProps {
  title: string
  subtitle: string
  description?: string
  backgroundImage?: string
  backgroundSources?: string[]
  backgroundAvifSources?: string[]
  backgroundPlaceholder?: string
  containerId?: string
  action?: {
    label: string
    href: string
  }
}

export const Hero = ({
  title,
  subtitle,
  description,
  backgroundImage = './assets/images/home/bghome.webp',
  backgroundSources,
  backgroundAvifSources,
  backgroundPlaceholder,
  containerId = 'hero-container',
  action,
}: HeroProps) => {
  const [resolvedBg, setResolvedBg] = useState(backgroundPlaceholder || backgroundImage)
  const backgroundLayerId = `${containerId}-background`
  const reducedMotion = useReducedMotion() ?? false
  const revealVariants = useMemo(() => getHeroRevealVariants(reducedMotion), [reducedMotion])
  const { container, item, words, word } = revealVariants

  useEffect(() => {
    if (!backgroundSources || backgroundSources.length === 0) return
    const width = window.innerWidth
    const dpr = window.devicePixelRatio || 1
    const effectiveWidth = width * dpr

    const pick = (sources: string[]) => {
      if (effectiveWidth < 750) return sources[0]
      if (effectiveWidth < 1400) return sources[Math.min(1, sources.length - 1)]
      return sources[sources.length - 1]
    }

    const webpCandidate = pick(backgroundSources)

    if (backgroundAvifSources && backgroundAvifSources.length === backgroundSources.length) {
      const avifCandidate = pick(backgroundAvifSources)
      const testImg = new Image()
      testImg.onload = () => setResolvedBg(avifCandidate)
      testImg.onerror = () => {
        const fallbackImg = new Image()
        fallbackImg.onload = () => setResolvedBg(webpCandidate)
        fallbackImg.onerror = () => setResolvedBg(webpCandidate)
        fallbackImg.src = webpCandidate
      }
      testImg.src = avifCandidate
    } else {
      const fallbackImg = new Image()
      fallbackImg.onload = () => setResolvedBg(webpCandidate)
      fallbackImg.onerror = () => setResolvedBg(webpCandidate)
      fallbackImg.src = webpCandidate
    }
  }, [backgroundSources, backgroundAvifSources])

  useBackgroundImage({
    backgroundImage: resolvedBg,
    containerId,
    parallaxLayerId: backgroundLayerId,
    backgroundAttachment: 'parallax',
    parallaxSpeed: 0.2,
  })

  return (
    <section id={containerId} className='hero'>
      <div id={backgroundLayerId} className='hero__background' aria-hidden='true' />
      <Container className='hero__content'>
        <motion.div
          className='hero__text'
          variants={container}
          initial='hidden'
          animate='visible'
        >
          <motion.h1 variants={item} className='hero__title'>
            <WordRevealText text={title} containerVariants={words} wordVariants={word} />
          </motion.h1>
          <motion.p variants={item} className='hero__subtitle'>
            <WordRevealText text={subtitle} containerVariants={words} wordVariants={word} />
          </motion.p>
          {description && (
            <motion.p variants={item} className='hero__description'>
              <WordRevealText text={description} containerVariants={words} wordVariants={word} />
            </motion.p>
          )}{' '}
          {action && (
            <motion.div variants={item} className='hero__actions'>
              <Link className='hero__action-link' to={action.href}>
                <WordRevealText
                  text={action.label}
                  containerVariants={words}
                  wordVariants={word}
                />
              </Link>
            </motion.div>
          )}{' '}
        </motion.div>
      </Container>

      <ImageDescriptionCaption
        description={{
          subject: 'The Decadence of the Romans',
          location: 'Édouard Debat-Ponsan',
          region: 'Musée d’Orsay',
        }}
        italicSubject
      />
    </section>
  )
}
