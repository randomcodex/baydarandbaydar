import { motion } from 'framer-motion'
import { Container } from '@ui/Container'
import { useBackgroundImage } from '@hooks/useBackgroundImage'
import './Vision.scss'

export interface VisionProps {
  className?: string
  backgroundImage?: string
  containerId?: string
}

export const Vision = ({
  className = '',
  backgroundImage = '/assets/images/vision/bgvision.webp',
  containerId = 'vision-container',
}: VisionProps) => {
  useBackgroundImage({
    backgroundImage,
    containerId,
    backgroundAttachment: 'parallax',
    parallaxSpeed: 0.5,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const sectionVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: 'easeOut',
      },
    },
  }

  return (
    <motion.section
      className={`vision ${className}`.trim()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      id={containerId}
    >
      <Container className='vision__container'>
        <div className='vision__content'>
          <div className='vision__card-container'>
            <motion.div
              className='vision__mission-card'
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true, amount: 0.1 }}
              variants={containerVariants}
            >
              <motion.div className='vision__card' variants={itemVariants}>
                <motion.section className='vision__card-section' variants={itemVariants}>
                  <motion.div className='vision__header' variants={itemVariants}>
                    <motion.h2 className='vision__title' variants={itemVariants}>
                      <span className='vision__title-text'>
                        Our Vision
                        <span className='vision__title-underline'></span>
                      </span>
                    </motion.h2>
                    <motion.p className='vision__intro' variants={itemVariants}>
                      <strong>Baydar &amp; Baydar</strong> is dedicated to the wines of Italy and
                      the estates behind them. We work with independent wineries and historic family
                      estates, each with its own identity, regional character and approach to
                      winemaking. Through direct relationships with producers, we seek to understand
                      the history and work behind each estate and introduce its wines to
                      international markets.
                    </motion.p>
                  </motion.div>

                  <motion.div className='vision__sections' variants={itemVariants}>
                    <motion.div
                      className='vision__section'
                      initial='hidden'
                      whileInView='visible'
                      viewport={{ once: true, amount: 0.3 }}
                      variants={sectionVariants}
                    >
                      <h3 className='vision__section-title'>
                        <span className='vision__section-title-text'>
                          Across Italy’s Regions
                          <span className='vision__section-title-underline'></span>
                        </span>
                      </h3>
                      <p className='vision__section-text'>
                        From southern coastlines to northern alpine slopes, estates we represent
                        span Italy’s twenty wine regions. Spending time in these territories shows
                        how deeply each estate is shaped by its own soil, elevation, and local
                        climate, and by generations of people who know how to read them. Whether
                        from historic appellations or emerging corners of the country, every winery
                        we represent carries a clear imprint of where it was grown.
                      </p>
                    </motion.div>

                    <motion.div
                      className='vision__section'
                      initial='hidden'
                      whileInView='visible'
                      viewport={{ once: true, amount: 0.3 }}
                      variants={sectionVariants}
                    >
                      <h3 className='vision__section-title'>
                        <span className='vision__section-title-text'>
                          Family & Craft
                          <span className='vision__section-title-underline'></span>
                        </span>
                      </h3>
                      <p className='vision__section-text'>
                        The character of a winery is shaped by the people behind it. In many parts
                        of Italy, winemaking traditions have been passed from one generation to the
                        next, with families maintaining a close connection to their vineyards and
                        region. Elsewhere, individual producers are developing their own approaches
                        while working within the traditions of their territory. Each brings a
                        different history and perspective to the wines they make.
                      </p>
                    </motion.div>

                    <motion.div
                      className='vision__sections-row'
                      initial='hidden'
                      whileInView='visible'
                      viewport={{ once: true, amount: 0.2 }}
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: {
                            staggerChildren: 0.2,
                          },
                        },
                      }}
                    >
                      <motion.div
                        className='vision__section vision__section--half'
                        variants={sectionVariants}
                      >
                        <h3 className='vision__section-title'>
                          <span className='vision__section-title-text'>
                            Wine as Cultural Memory
                            <span className='vision__section-title-underline'></span>
                          </span>
                        </h3>
                        <p className='vision__section-text'>
                          Wine has long been part of Italy’s cultural and social history. Its
                          presence is reflected in the landscape, local traditions, art and the
                          rituals of the table. Caravaggio’s Bacchus is one expression of this
                          enduring relationship between wine and Italian culture. Beyond its place
                          in everyday life, wine remains closely connected to the history, identity
                          and traditions of the regions where it is made.
                        </p>
                      </motion.div>

                      <motion.div
                        className='vision__section vision__section--half'
                        variants={sectionVariants}
                      >
                        <h3 className='vision__section-title'>
                          <span className='vision__section-title-text'>
                            At the Table
                            <span className='vision__section-title-underline'></span>
                          </span>
                        </h3>
                        <p className='vision__section-text'>
                          We work alongside professionals in the specialist trade and hospitality,
                          including hotels, restaurants, and dining groups that value provenance,
                          consistency, and trust. Our focus is on steady, lasting collaboration,
                          connecting each estate with partners who understand where the wine comes
                          from.
                        </p>
                      </motion.div>
                    </motion.div>

                    <motion.div
                      className='vision__section'
                      initial='hidden'
                      whileInView='visible'
                      viewport={{ once: true, amount: 0.3 }}
                      variants={sectionVariants}
                    >
                      <h3 className='vision__section-title'>
                        <span className='vision__section-title-text'>
                          From One Harvest to the Next
                          <span className='vision__section-title-underline'></span>
                        </span>
                      </h3>
                      <p className='vision__section-text'>
                        As our relationships grow, we gain a deeper understanding of what defines
                        each estate and how its identity is expressed from one harvest to the next.
                        Each harvest brings its own characteristics, while the origins and character
                        of the estate remain central. As these wines reach new markets, our role is
                        to preserve that identity and represent each producer faithfully, keeping
                        the character of their work clear across borders and over time.
                      </p>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className='vision__signature'
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true, amount: 0.5 }}
                    variants={sectionVariants}
                  >
                    <div className='vision__signature-content'>
                      <p className='vision__signature-name'>- Barış Baydar -</p>
                      <p className='vision__signature-title'>Director, Baydar &amp; Baydar</p>
                    </div>
                  </motion.div>
                </motion.section>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>

      <div className='vision__image-attribution' aria-label='Painting attribution'>
        <span>Bacco</span>
        <span>Caravaggio</span>
        <span>Uffizi Gallery</span>
      </div>
    </motion.section>
  )
}
