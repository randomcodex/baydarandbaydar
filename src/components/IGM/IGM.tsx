import { motion } from 'framer-motion'
import { Container } from '@ui/Container'
import GlowingDivider from '@ui/GlowingDivider'
import { WordRevealText } from '@ui/WordRevealText'
import './IGM.scss'

export interface IGMProps {
  className?: string
  containerId?: string
}

export const IGM = ({ className = '', containerId = 'igm-container' }: IGMProps) => {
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
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const logoVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <div id={containerId} className={`igm ${className}`}>
      <Container>
        <motion.div
          className='igm__content'
          variants={containerVariants}
          initial='hidden'
          animate='visible'
        >
          <motion.div className='igm__divider' variants={itemVariants}>
            <GlowingDivider />
          </motion.div>

          <motion.h1 className='igm__title' variants={itemVariants}>
            <WordRevealText text='Istituto Grandi Marchi' reveal />
          </motion.h1>

          <motion.p className='igm__description' variants={itemVariants}>
            <WordRevealText
              text='At Baydar & Baydar, we embrace the values of Istituto Grandi Marchi: a respect for regional authenticity, family stewardship, and long-term dedication to Italian wine culture.'
              reveal
            />
          </motion.p>

          <motion.div className='igm__logo-container' variants={logoVariants}>
            <div className='igm__logo-glow' />
            <a
              href='https://www.istitutograndimarchi.it/'
              target='_blank'
              rel='noopener noreferrer'
              className='igm__logo-link'
            >
              <img
                alt='Istituto Grandi Marchi Official Logo'
                className='igm__logo-image'
                src='./assets/images/igm/logoigm.png'
              />
            </a>
          </motion.div>

          <motion.div className='igm__divider' variants={itemVariants}>
            <GlowingDivider />
          </motion.div>
        </motion.div>
      </Container>
    </div>
  )
}
