import { Fragment, useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '@ui/Container'
import GlowingDivider from '@ui/GlowingDivider'
import { getWordRevealVariants, WordRevealText } from '@ui/WordRevealText'
import { useBackgroundImage } from '@hooks/useBackgroundImage'
import { ImageDescriptionCaption } from '@components/ImageDescriptionCaption'
import './Vision.scss'

export interface VisionProps {
  className?: string
  backgroundImage?: string
  containerId?: string
}

interface VisionChapter {
  id: string
  title: string
  text: string
  italicPhrases?: string[]
}

const visionChapters: VisionChapter[] = [
  {
    id: 'regions',
    title: 'Across Italy’s Regions',
    text: 'From southern coastlines to northern alpine slopes, estates we represent span Italy’s twenty wine regions. Spending time in these territories shows how deeply each estate is shaped by its own soil, elevation, and local climate, and by generations of people who know how to read them. Whether from historic appellations or emerging corners of the country, every winery we represent carries a clear imprint of where it was grown.',
  },
  {
    id: 'craft',
    title: 'Family & Craft',
    text: 'The character of a winery is shaped by the people behind it. In many parts of Italy, winemaking traditions have been passed from one generation to the next, with families maintaining a close connection to their vineyards and region. Elsewhere, individual producers are developing their own approaches while working within the traditions of their territory. Each brings a different history and perspective to the wines they make.',
  },
  {
    id: 'culture',
    title: 'Wine as Cultural Memory',
    text: 'Wine has long been part of Italy’s cultural and social history. Its presence is reflected in the landscape, local traditions, art and the rituals of the table. Caravaggio’s Bacchus is one expression of this enduring relationship between wine and Italian culture. Beyond its place in everyday life, wine remains closely connected to the history, identity and traditions of the regions where it is made.',
    italicPhrases: ['Bacchus'],
  },
  {
    id: 'table',
    title: 'At the Table',
    text: 'We work alongside professionals in the specialist trade and hospitality, including hotels, restaurants, and dining groups that value provenance, consistency, and trust. Our focus is on steady, lasting collaboration, connecting each estate with partners who understand where the wine comes from.',
  },
  {
    id: 'harvest',
    title: 'From One Harvest to the Next',
    text: 'As our relationships grow, we gain a deeper understanding of what defines each estate and how its identity is expressed from one harvest to the next. Each harvest brings its own characteristics, while the origins and character of the estate remain central. As these wines reach new markets, our role is to preserve that identity and represent each producer faithfully, keeping the character of their work clear across borders and over time.',
  },
]

export const Vision = ({
  className = '',
  backgroundImage = '/assets/images/vision/bgvision.webp',
  containerId = 'vision-container',
}: VisionProps) => {
  const reducedMotion = useReducedMotion() ?? false
  const revealVariants = useMemo(
    () => getWordRevealVariants(reducedMotion),
    [reducedMotion],
  )

  useBackgroundImage({
    backgroundImage,
    containerId,
    backgroundAttachment: reducedMotion ? 'scroll' : 'parallax',
    parallaxSpeed: 0.3,
  })

  return (
    <section className={`vision ${className}`.trim()} id={containerId}>
      <Container className='vision__container'>
        <div className='vision__content'>
          <motion.header
            className='vision__intro'
            initial={reducedMotion ? false : 'hidden'}
            animate='visible'
            variants={revealVariants.container}
          >
            <motion.p className='vision__eyebrow' variants={revealVariants.item}>
              <WordRevealText
                text='Our Approach'
                containerVariants={revealVariants.words}
                wordVariants={revealVariants.word}
              />
            </motion.p>
            <motion.h1 className='vision__title' variants={revealVariants.item}>
              <WordRevealText
                text='On Representing Italian Estates'
                containerVariants={revealVariants.words}
                wordVariants={revealVariants.word}
              />
            </motion.h1>
            <motion.p className='vision__intro-text' variants={revealVariants.item}>
              <strong>
                <WordRevealText
                  text='Baydar & Baydar'
                  containerVariants={revealVariants.words}
                  wordVariants={revealVariants.word}
                />
              </strong>{' '}
              <WordRevealText
                text='is dedicated to the wines of Italy and the estates behind them. We work with independent wineries and historic family estates, each with its own identity, regional character and approach to winemaking. Through direct relationships with producers, we seek to understand the history and work behind each estate and introduce its wines to international markets.'
                containerVariants={revealVariants.words}
                wordVariants={revealVariants.word}
              />
            </motion.p>
          </motion.header>

          {visionChapters.map((chapter, index) => (
            <Fragment key={chapter.id}>
              <motion.section
                id={`vision-${chapter.id}`}
                className={`vision__chapter${index % 2 === 1 ? ' vision__chapter--right' : ''}`}
                aria-labelledby={`vision-${chapter.id}-title`}
                initial={reducedMotion ? false : 'hidden'}
                whileInView='visible'
                viewport={{ once: true, amount: 0.25 }}
                variants={revealVariants.container}
              >
                <motion.div className='vision__chapter-divider' variants={revealVariants.item}>
                  <GlowingDivider delay={index} />
                </motion.div>
                <motion.div className='vision__chapter-copy' variants={revealVariants.item}>
                  <h2 id={`vision-${chapter.id}-title`} className='vision__chapter-title'>
                    <WordRevealText
                      text={chapter.title}
                      containerVariants={revealVariants.words}
                      wordVariants={revealVariants.word}
                      italicPhrases={chapter.italicPhrases}
                    />
                  </h2>
                  <p className='vision__chapter-text'>
                    <WordRevealText
                      text={chapter.text}
                      containerVariants={revealVariants.words}
                      wordVariants={revealVariants.word}
                      italicPhrases={chapter.italicPhrases}
                    />
                  </p>
                </motion.div>
              </motion.section>
            </Fragment>
          ))}

          <motion.footer
            className='vision__signature'
            initial={reducedMotion ? false : 'hidden'}
            whileInView='visible'
            viewport={{ once: true, amount: 0.5 }}
            variants={revealVariants.container}
          >
            <motion.div className='vision__signature-divider' variants={revealVariants.item}>
              <GlowingDivider delay={visionChapters.length} />
            </motion.div>
            <motion.p className='vision__signature-name' variants={revealVariants.item}>
              <WordRevealText
                text='Barış Baydar'
                containerVariants={revealVariants.words}
                wordVariants={revealVariants.word}
              />
            </motion.p>
            <motion.p className='vision__signature-title' variants={revealVariants.item}>
              <WordRevealText
                text='Director, Baydar & Baydar'
                containerVariants={revealVariants.words}
                wordVariants={revealVariants.word}
              />
            </motion.p>
          </motion.footer>
        </div>
      </Container>

      <ImageDescriptionCaption
        description={{
          subject: 'Bacco',
          location: 'Caravaggio',
          region: 'Uffizi Gallery',
        }}
        italicSubject
      />
    </section>
  )
}
