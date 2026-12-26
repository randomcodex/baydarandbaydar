import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getHeroRevealVariants } from '../../animations'
import { Container } from '@ui/Container'
import { WordRevealText } from '@ui/WordRevealText'
import { useBackgroundImage } from '@hooks/useBackgroundImage'
import { ImageDescriptionCaption } from '@components/ImageDescriptionCaption'
import './Hero.scss'
import { useEffect, useMemo, useState } from 'react'

const isChristmasDisplayPeriod = (date: Date) => {
  const previewEnabled =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('christmasPreview') === '1'

  return (
    previewEnabled ||
    (date.getMonth() === 11 && date.getDate() >= 1 && date.getDate() <= 25)
  )
}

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
  const [isChristmasPeriod, setIsChristmasPeriod] = useState(() =>
    isChristmasDisplayPeriod(new Date())
  )
  const [showChristmasMessage, setShowChristmasMessage] = useState(false)
  const backgroundLayerId = `${containerId}-background`
  const reducedMotion = useReducedMotion() ?? false
  const revealVariants = useMemo(() => getHeroRevealVariants(reducedMotion), [reducedMotion])
  const { container, item, words, word } = revealVariants
  const displayedTitle = isChristmasPeriod && showChristmasMessage ? 'Merry Christmas' : title
  const titleWords = useMemo(
    () => ({
      hidden: {},
      visible: {
        transition: {
          delayChildren: reducedMotion ? 0 : 0.08,
          staggerChildren: reducedMotion ? 0 : 0.16,
        },
      },
    }),
    [reducedMotion]
  )
  const titleWord = useMemo(
    () => ({
      hidden: {
        opacity: reducedMotion ? 1 : 0,
        y: reducedMotion ? 0 : 36,
        filter: reducedMotion ? 'blur(0px)' : 'blur(6px)',
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
          duration: reducedMotion ? 0 : 1.45,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    }),
    [reducedMotion]
  )

  useEffect(() => {
    let midnightTimeout: number

    const updateChristmasPeriod = () => {
      const now = new Date()
      setIsChristmasPeriod(isChristmasDisplayPeriod(now))

      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      midnightTimeout = window.setTimeout(
        updateChristmasPeriod,
        nextMidnight.getTime() - now.getTime() + 25
      )
    }

    updateChristmasPeriod()

    return () => window.clearTimeout(midnightTimeout)
  }, [])

  useEffect(() => {
    if (!isChristmasPeriod) {
      setShowChristmasMessage(false)
      return
    }

    const interval = window.setInterval(
      () => setShowChristmasMessage(current => !current),
      5000
    )

    return () => window.clearInterval(interval)
  }, [isChristmasPeriod])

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
          <motion.h1
            variants={item}
            className='hero__title'
            aria-label={displayedTitle}
          >
            <AnimatePresence mode='wait' initial={false}>
              <motion.span
                key={displayedTitle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeInOut' }}
                aria-hidden='true'
              >
                <WordRevealText
                  text={displayedTitle}
                  containerVariants={titleWords}
                  wordVariants={titleWord}
                  reveal
                />
              </motion.span>
            </AnimatePresence>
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
