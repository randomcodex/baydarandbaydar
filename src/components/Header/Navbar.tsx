import { useState } from 'react'
import './Navbar.scss'
import SocialMediaIcons from '../SocialMediaIcons'
import Logo from '../Logo'
import { HamburgerMenu } from '../../ui/HamburgerMenu'
import { useWindowSize } from '@/hooks'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { width } = useWindowSize()
  const menuItems = [
    { label: 'Estates', to: '/portfolio' },
    { label: 'Our Approach', to: '/vision' },
    { label: 'Istituto Grandi Marchi', to: '/igm' },
  ]

  return (
    <nav className='navbar'>
      <Logo className='navbar__logo' size='large' />
      <SocialMediaIcons
        className='navbar__social'
        size='medium'
        variant='compact'
        isVisible={width >= 1024 || isMenuOpen}
      />
      <div className='navbar__hamburger'>
        <HamburgerMenu menuItems={menuItems} onOpenChange={setIsMenuOpen} />
      </div>
    </nav>
  )
}
