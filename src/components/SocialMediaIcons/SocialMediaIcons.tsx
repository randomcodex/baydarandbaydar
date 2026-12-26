import { env } from '@config/env'
import { motion } from 'framer-motion'
import './SocialMediaIcons.scss'

const socialGroupVariants = {
  hidden: { transition: { staggerChildren: 0.045, staggerDirection: 1 } },
  visible: { transition: { staggerChildren: 0.055, staggerDirection: -1 } }
}

const socialIconVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.18, ease: 'easeIn' }
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.22, ease: 'easeOut' }
  }
}

export interface SocialMediaIconsProps {
  className?: string
  size?: 'small' | 'medium' | 'large'
  variant?: 'default' | 'compact' | 'spacious'
  isVisible?: boolean
}

export const SocialMediaIcons = ({
  className = '',
  size = 'medium',
  variant = 'default',
  isVisible = true
}: SocialMediaIconsProps) => {  const baseClass = 'social-media-icons'
  const classes = [
    baseClass,
    variant !== 'default' ? `${baseClass}--${variant}` : '',
    className
  ].filter(Boolean).join(' ')

  const linkSizeClass = size !== 'medium' ? `${baseClass}__link--${size}` : ''
  return (
    <motion.div
      className={classes}
      variants={socialGroupVariants}
      initial={isVisible ? 'visible' : 'hidden'}
      animate={isVisible ? 'visible' : 'hidden'}
      aria-hidden={!isVisible}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <motion.a
        href="https://facebook.com/people/Baydar-Baydar/61565184459208/" 
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${baseClass}__link--facebook ${linkSizeClass}`.trim()}
        aria-label="Facebook"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/facebooksvgrepo.svg" alt="Facebook" />
      </motion.a>
      <motion.a
        href="https://instagram.com/baydarandbaydar" 
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${baseClass}__link--instagram ${linkSizeClass}`.trim()}
        aria-label="Instagram"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/instagramsvgrepo.svg" alt="Instagram" />
      </motion.a>
      <motion.a
        href="https://twitter.com/baydarandbaydar" 
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${baseClass}__link--twitter ${linkSizeClass}`.trim()}
        aria-label="Twitter"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/twittersvgrepo.svg" alt="Twitter" />
      </motion.a>
      <motion.a
        href={env.COMPANY_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${linkSizeClass}`.trim()}
        aria-label="WhatsApp"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/whatsappsvgrepo.svg" alt="WhatsApp" />
      </motion.a>
      <motion.a
        href="https://linkedin.com/company/baydarandbaydar" 
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${linkSizeClass}`.trim()}
        aria-label="LinkedIn"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/linkedinsvgrepo.svg" alt="LinkedIn" />
      </motion.a>
      <motion.a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(env.COMPANY_EMAIL)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass}__link ${linkSizeClass}`.trim()}
        aria-label="Email"
        tabIndex={isVisible ? undefined : -1}
        variants={socialIconVariants}
        whileHover={{ y: -1, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src="./assets/images/social/emailsvgrepo.svg" alt="Email" />
      </motion.a>
    </motion.div>
  )
}

export default SocialMediaIcons
