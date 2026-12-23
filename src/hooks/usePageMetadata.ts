import { useEffect } from 'react'
import { env } from '../config'

interface PageMetadata {
  title?: string
  description?: string
  keywords?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  canonicalUrl?: string
  structuredData?: Record<string, unknown>
}

export const usePageMetadata = (metadata: PageMetadata) => {
  useEffect(() => {

    if (metadata.title) {
      document.title = metadata.title
    }

    if (metadata.description) {
      let metaDescription = document.querySelector('meta[name="description"]')
      if (!metaDescription) {
        metaDescription = document.createElement('meta')
        metaDescription.setAttribute('name', 'description')
        document.head.appendChild(metaDescription)
      }
      metaDescription.setAttribute('content', metadata.description)
    }

    if (metadata.keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]')
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta')
        metaKeywords.setAttribute('name', 'keywords')
        document.head.appendChild(metaKeywords)
      }
      metaKeywords.setAttribute('content', metadata.keywords)
    }

    if (metadata.ogTitle) {
      let ogTitle = document.querySelector('meta[property="og:title"]')
      if (!ogTitle) {
        ogTitle = document.createElement('meta')
        ogTitle.setAttribute('property', 'og:title')
        document.head.appendChild(ogTitle)
      }
      ogTitle.setAttribute('content', metadata.ogTitle)

      let twitterTitle = document.querySelector('meta[name="twitter:title"]')
      if (!twitterTitle) {
        twitterTitle = document.createElement('meta')
        twitterTitle.setAttribute('name', 'twitter:title')
        document.head.appendChild(twitterTitle)
      }
      twitterTitle.setAttribute('content', metadata.ogTitle)
    }

    if (metadata.ogDescription) {
      let ogDescription = document.querySelector('meta[property="og:description"]')
      if (!ogDescription) {
        ogDescription = document.createElement('meta')
        ogDescription.setAttribute('property', 'og:description')
        document.head.appendChild(ogDescription)
      }
      ogDescription.setAttribute('content', metadata.ogDescription)

      let twitterDescription = document.querySelector('meta[name="twitter:description"]')
      if (!twitterDescription) {
        twitterDescription = document.createElement('meta')
        twitterDescription.setAttribute('name', 'twitter:description')
        document.head.appendChild(twitterDescription)
      }
      twitterDescription.setAttribute('content', metadata.ogDescription)
    }

    if (metadata.ogImage) {
      let ogImage = document.querySelector('meta[property="og:image"]')
      if (!ogImage) {
        ogImage = document.createElement('meta')
        ogImage.setAttribute('property', 'og:image')
        document.head.appendChild(ogImage)
      }
      ogImage.setAttribute('content', metadata.ogImage)
    }

    if (env.FACEBOOK_APP_ID) {
      let fbAppId = document.querySelector('meta[property="fb:app_id"]')
      if (!fbAppId) {
        fbAppId = document.createElement('meta')
        fbAppId.setAttribute('property', 'fb:app_id')
        document.head.appendChild(fbAppId)
      }
      fbAppId.setAttribute('content', env.FACEBOOK_APP_ID)
    }
    if (metadata.canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', `${env.SITE_URL}${metadata.canonicalUrl}`)
    }

    if (metadata.structuredData) {

      const existingScript = document.querySelector('script[type="application/ld+json"]')
      if (existingScript) {
        existingScript.remove()
      }

      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(metadata.structuredData)
      document.head.appendChild(script)
    }

  }, [
    metadata.title,
    metadata.description,
    metadata.keywords,
    metadata.ogTitle,
    metadata.ogDescription,
    metadata.ogImage,
    metadata.canonicalUrl,
    metadata.structuredData
  ])
}
