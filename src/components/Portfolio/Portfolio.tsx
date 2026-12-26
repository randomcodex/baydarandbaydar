import { env } from '@config/env'
import { Container } from '@ui/Container'
import GlowingDivider from '@ui/GlowingDivider'
import {
  getWordRevealVariants,
  WordRevealText,
  type WordRevealVariants,
} from '@ui/WordRevealText'
import { ImageDescriptionCaption } from '@components/ImageDescriptionCaption'
import { useBackgroundImage } from '@hooks/useBackgroundImage'
import { useMemo, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  portfolioCopy,
  portfolioProducers,
  type PortfolioImageDescription,
  type PortfolioSignatureWine,
} from './portfolioContent'
import './Portfolio.scss'

type PortfolioRevealVariants = WordRevealVariants

const sortedProducers = [...portfolioProducers].sort((first, second) =>
  first.name.localeCompare(second.name, 'it', { sensitivity: 'base' }),
)

interface PortfolioPanelCopyProps {
  id: string
  eyebrow: string
  heading: string
  text: string
  headingHref?: string
  headingLevel: 'h2' | 'h3'
  className: string
  textClassName?: string
  italicPhrases?: string[]
  revealVariants: PortfolioRevealVariants
}

const PortfolioPanelCopy = ({
  id,
  eyebrow,
  heading,
  text,
  headingHref,
  headingLevel,
  className,
  textClassName = '',
  italicPhrases,
  revealVariants,
}: PortfolioPanelCopyProps) => {
  const { container, item, words, word } = revealVariants
  const Heading = headingLevel

  return (
    <motion.div className={className} variants={container}>
      <motion.p className='portfolio__eyebrow' variants={item}>
        <WordRevealText text={eyebrow} containerVariants={words} wordVariants={word} />
      </motion.p>
      <motion.div variants={item}>
        <Heading id={`${id}-title`} className='portfolio__panel-title'>
          {headingHref ? (
            <a
              className='portfolio__panel-title-link'
              href={headingHref}
              target='_blank'
              rel='noopener noreferrer'
            >
              <WordRevealText
                text={heading}
                containerVariants={words}
                wordVariants={word}
                italicPhrases={italicPhrases}
              />
            </a>
          ) : (
            <WordRevealText
              text={heading}
              containerVariants={words}
              wordVariants={word}
              italicPhrases={italicPhrases}
            />
          )}
        </Heading>
      </motion.div>
      <motion.p className={`portfolio__panel-text ${textClassName}`.trim()} variants={item}>
        <WordRevealText
          text={text}
          containerVariants={words}
          wordVariants={word}
          italicPhrases={italicPhrases}
        />
      </motion.p>
    </motion.div>
  )
}

interface PortfolioPanelFrameProps {
  id: string
  className?: string
  backgroundImage: string
  backgroundPosition?: string
  imageDescription: PortfolioImageDescription
  reducedMotion: boolean
  variants: Variants
  contentClassName?: string
  children: ReactNode
}

const PortfolioPanelFrame = ({
  id,
  className = '',
  backgroundImage,
  backgroundPosition = 'center',
  imageDescription,
  reducedMotion,
  variants,
  contentClassName = '',
  children,
}: PortfolioPanelFrameProps) => (
  <motion.section
    id={id}
    className={`portfolio__panel ${className}`.trim()}
    aria-labelledby={`${id}-title`}
    initial={reducedMotion ? false : 'hidden'}
    whileInView='visible'
    viewport={{ once: true, amount: 0.25 }}
    variants={variants}
  >
    <motion.div
      className='portfolio__panel-background'
      style={{ backgroundImage: `url("${backgroundImage}")`, backgroundPosition }}
      aria-hidden='true'
      initial={reducedMotion ? false : { opacity: 0.9, scale: 1.07 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.25, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.25 }}
    />
    <div className='portfolio__panel-divider portfolio__panel-divider--top' aria-hidden='true'>
      <GlowingDivider />
    </div>
    <Container className={`portfolio__panel-container ${contentClassName}`.trim()}>
      {children}
    </Container>
    <div className='portfolio__panel-divider portfolio__panel-divider--bottom' aria-hidden='true'>
      <GlowingDivider />
    </div>
    <ImageDescriptionCaption description={imageDescription} />
  </motion.section>
)

interface PortfolioPanelProps {
  id: string
  heading: string
  text: string
  eyebrow: string
  backgroundImage: string
  backgroundPosition?: string
  imageDescription: PortfolioImageDescription
  italicPhrases?: string[]
  headingHref?: string
  headingLevel: 'h2' | 'h3'
  alignment?: 'left' | 'right'
  reducedMotion: boolean
  revealVariants: PortfolioRevealVariants
}

const PortfolioPanel = ({
  id,
  heading,
  text,
  eyebrow,
  backgroundImage,
  backgroundPosition = 'center',
  imageDescription,
  italicPhrases,
  headingHref,
  headingLevel,
  alignment = 'left',
  reducedMotion,
  revealVariants,
}: PortfolioPanelProps) => {
  return (
    <PortfolioPanelFrame
      id={id}
      className={`portfolio__panel--${alignment}`}
      backgroundImage={backgroundImage}
      backgroundPosition={backgroundPosition}
      imageDescription={imageDescription}
      reducedMotion={reducedMotion}
      variants={revealVariants.container}
    >
      <PortfolioPanelCopy
        id={id}
        eyebrow={eyebrow}
        heading={heading}
        text={text}
        headingHref={headingHref}
        headingLevel={headingLevel}
        className='portfolio__panel-copy'
        italicPhrases={italicPhrases}
        revealVariants={revealVariants}
      />
    </PortfolioPanelFrame>
  )
}

interface PortfolioSignatureWinePanelProps {
  producerId: string
  wine: PortfolioSignatureWine
  reducedMotion: boolean
  revealVariants: PortfolioRevealVariants
}

const PortfolioSignatureWinePanel = ({
  producerId,
  wine,
  reducedMotion,
  revealVariants,
}: PortfolioSignatureWinePanelProps) => {
  const id = `${producerId}-signature-wine`
  const [isBottleScaled, setIsBottleScaled] = useState(false)

  return (
    <PortfolioPanelFrame
      id={id}
      className='portfolio__panel--left portfolio__signature-wine'
      backgroundImage={wine.backgroundImage}
      backgroundPosition={wine.backgroundPosition}
      imageDescription={wine.imageDescription}
      reducedMotion={reducedMotion}
      variants={revealVariants.container}
      contentClassName='portfolio__signature-wine-container'
    >
      {wine.bottleImage && (
        <motion.figure className='portfolio__signature-wine-figure' variants={revealVariants.item}>
          <button
            type='button'
            className={`portfolio__signature-wine-button ${
              isBottleScaled ? 'portfolio__signature-wine-button--scaled' : ''
            }`}
            aria-label={`${isBottleScaled ? 'Restore' : 'Enlarge'} ${
              wine.bottleAlt ?? 'signature wine bottle'
            }`}
            aria-pressed={isBottleScaled}
            onClick={() => setIsBottleScaled(scaled => !scaled)}
          >
            <img src={wine.bottleImage} alt={wine.bottleAlt ?? 'Producer signature wine bottle'} />
          </button>
        </motion.figure>
      )}
      <PortfolioPanelCopy
        id={id}
        eyebrow={wine.eyebrow}
        heading={wine.heading}
        text={wine.text}
        headingLevel='h3'
        className='portfolio__signature-wine-layout'
        textClassName='portfolio__signature-wine-text'
        italicPhrases={wine.italicPhrases}
        revealVariants={revealVariants}
      />
    </PortfolioPanelFrame>
  )
}

export const Portfolio = () => {
  const reducedMotion = useReducedMotion() ?? false
  const revealVariants = useMemo(() => getWordRevealVariants(reducedMotion), [reducedMotion])

  useBackgroundImage({
    backgroundImage: '/assets/images/portfolio/bgportfolio.webp',
    containerId: 'portfolio-hero',
    backgroundAttachment: reducedMotion ? 'scroll' : 'parallax',
    parallaxSpeed: 0.3,
  })

  const { container, item } = revealVariants

  return (
    <div className='portfolio'>
      <section id='portfolio-hero' className='portfolio__hero'>
        <Container className='portfolio__hero-container'>
          <motion.div
            className='portfolio__hero-copy'
            variants={container}
            initial={reducedMotion ? false : 'hidden'}
            animate='visible'
          >
            <motion.p className='portfolio__eyebrow' variants={item}>
              {portfolioCopy.heroEyebrow}
            </motion.p>
            <motion.h1 id='portfolio-title' className='portfolio__hero-title' variants={item}>
              <WordRevealText text={portfolioCopy.heroTitle} />
            </motion.h1>
            <motion.p className='portfolio__hero-description' variants={item}>
              {portfolioCopy.heroDescription}
            </motion.p>
          </motion.div>
        </Container>
        <ImageDescriptionCaption description={portfolioCopy.artworkDescription} italicSubject />
      </section>

      <section id='portfolio-producers' aria-label='Portfolio producers'>
        {sortedProducers.map(producer => (
          <article key={producer.id} className='portfolio__producer'>
            <PortfolioPanel
              id={producer.id}
              heading={producer.name}
              text={producer.introduction}
              eyebrow={producer.region}
              headingHref={producer.headingHref}
              backgroundImage={producer.backgroundImage}
              backgroundPosition={producer.backgroundPosition}
              imageDescription={producer.imageDescription}
              headingLevel='h2'
              reducedMotion={reducedMotion}
              revealVariants={revealVariants}
            />
            {producer.stories.map((story, index) => (
              <PortfolioPanel
                key={`${producer.id}-${story.id}`}
                id={`${producer.id}-${story.id}`}
                heading={story.heading}
                text={story.text}
                eyebrow={story.eyebrow}
                backgroundImage={story.backgroundImage}
                backgroundPosition={story.backgroundPosition}
                imageDescription={story.imageDescription}
                italicPhrases={story.italicPhrases}
                headingLevel='h3'
                alignment={index % 2 === 0 ? 'right' : 'left'}
                reducedMotion={reducedMotion}
                revealVariants={revealVariants}
              />
            ))}
            <PortfolioSignatureWinePanel
              producerId={producer.id}
              wine={producer.signatureWine}
              reducedMotion={reducedMotion}
              revealVariants={revealVariants}
            />
          </article>
        ))}
      </section>

      <section className='portfolio__contact' aria-labelledby='portfolio-contact-title'>
        <Container className='portfolio__contact-container'>
          <div className='portfolio__contact-copy'>
            <h2 id='portfolio-contact-title' className='portfolio__contact-title'>
              {portfolioCopy.contactTitle}
            </h2>
            <p className='portfolio__contact-description'>{portfolioCopy.contactDescription}</p>
            <div className='portfolio__contact-actions'>
              <a
                className='portfolio__contact-link'
                href={env.COMPANY_WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
              >
                {portfolioCopy.contactLink}
              </a>
              <Link className='portfolio__contact-link portfolio__approach-link' to='/vision'>
                {portfolioCopy.approachLink}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
