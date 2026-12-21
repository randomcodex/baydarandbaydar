import { usePageMetadata } from '@hooks/usePageMetadata'
import { IGM as IGMComponent } from '@/components/IGM'

export const IGM = () => {
  usePageMetadata({
    title: 'Istituto Grandi Marchi | Baydar & Baydar',
    description:
      ' At Baydar & Baydar, we embrace the values of Istituto Grandi Marchi: a respect for regional authenticity, family stewardship, and long-term dedication to Italian wine culture.',
  })

  return <IGMComponent containerId='igm-container' />
}
