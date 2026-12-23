import { usePageMetadata } from '@hooks/usePageMetadata'
import { IGM as IGMComponent } from '@/components/IGM'

export const IGM = () => {
  const description =
    'A shared regard for regional authenticity, family stewardship, and the traditions that shape Italian wine.'

  usePageMetadata({
    title: 'Istituto Grandi Marchi | Baydar & Baydar',
    description,
    ogTitle: 'Istituto Grandi Marchi | Baydar & Baydar',
    ogDescription: description,
  })

  return <IGMComponent containerId='igm-container' />
}
