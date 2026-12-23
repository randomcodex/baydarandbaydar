import './Navbar.scss'
import SocialMediaIcons from '../SocialMediaIcons'
import Logo from '../Logo'
import { HamburgerMenu } from '../../ui/HamburgerMenu'

export const Navbar = () => {
  const menuItems = [
    { label: 'Estates', to: '/portfolio' },
    { label: 'Our Approach', to: '/vision' },
    { label: 'Istituto Grandi Marchi', to: '/igm' },
  ]

  return (
    <nav className='navbar'>
      <Logo className='navbar__logo' size='large' />
      <SocialMediaIcons className='navbar__social' size='medium' variant='compact' />
      <div className='navbar__hamburger'>
        <HamburgerMenu menuItems={menuItems} />
      </div>
    </nav>
  )
}
