import type { ImageDescription } from '@/types'
import './ImageDescriptionCaption.scss'

export interface ImageDescriptionCaptionProps {
  description: ImageDescription
  className?: string
  italicSubject?: boolean
}

export const ImageDescriptionCaption = ({
  description,
  className = '',
  italicSubject = false,
}: ImageDescriptionCaptionProps) => (
  <div
    className={`image-description-caption ${className}`.trim()}
    role='group'
    aria-label='Image description'
  >
    <span>{italicSubject ? <em>{description.subject}</em> : description.subject}</span>
    <span>{description.location}</span>
    <span>{description.region}</span>
  </div>
)
