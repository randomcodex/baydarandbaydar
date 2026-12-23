import { usePageMetadata } from '@hooks/usePageMetadata'
import { Vision as VisionComponent } from '@/components/Vision'

export const Vision = () => {
  const description =
    'Direct relationships with Italian estates shape how we understand their regions, histories, and wines, and how we represent each producer to hospitality and the specialist trade.'

  usePageMetadata({
    title: 'Our Approach | Baydar & Baydar',
    description,
    ogTitle: 'Our Approach | Baydar & Baydar',
    ogDescription: description,
    keywords:
      'fine wine representation, Italian wineries, wine trade philosophy, winery partnerships, Baydar & Baydar',
  })

  return (
    <VisionComponent
      backgroundImage='./assets/images/vision/bgvision.webp'
      containerId='vision-container'
    />
  )
}
