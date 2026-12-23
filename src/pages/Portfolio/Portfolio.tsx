import { usePageMetadata } from '@hooks/usePageMetadata'
import { Portfolio as PortfolioComponent } from '@/components/Portfolio/Portfolio'

export const Portfolio = () => {
  const description =
    'Profiles of the Italian estates we represent, and the regions, people, and cellar practices that shape their wines.'

  usePageMetadata({
    title: 'Estates & Origins | Baydar & Baydar',
    description,
    ogTitle: 'Estates & Origins | Baydar & Baydar',
    ogDescription: description,
    canonicalUrl: '/portfolio',
  })

  return <PortfolioComponent />
}
