import { useEffect, useCallback, useMemo, useRef } from 'react'

export interface UseBackgroundImageOptions {
  backgroundImage?: string
  containerId: string
  backgroundSize?: string
  backgroundPosition?: string
  backgroundRepeat?: string
  backgroundAttachment?: 'fixed' | 'scroll' | 'parallax'
  parallaxLayerId?: string
  parallaxSpeed?: number
}

export const useBackgroundImage = ({
  backgroundImage,
  containerId,
  backgroundSize = 'cover',
  backgroundPosition = 'center',
  backgroundRepeat = 'no-repeat',
  backgroundAttachment = 'parallax',
  parallaxLayerId,
  parallaxSpeed = 0.5
}: UseBackgroundImageOptions) => {
  const isBackgroundLoadedRef = useRef(false)
  const elementRef = useRef<HTMLElement | null>(null)
  const backgroundElementRef = useRef<HTMLElement | null>(null)

  const memoizedContainerId = useMemo(() => containerId, [containerId])

  const handleScroll = useCallback(() => {
    const element = elementRef.current
    const backgroundElement = backgroundElementRef.current
    if (!element || !backgroundElement || backgroundAttachment !== 'parallax') return

    const rect = element.getBoundingClientRect()
    const scrolled = window.pageYOffset
    const elementTop = element.offsetTop
    const rate = (scrolled - elementTop) * parallaxSpeed

    if (parallaxLayerId && window.matchMedia('(max-width: 1023px)').matches) {
      const firstVisibleScroll = Math.max(0, elementTop - window.innerHeight)
      const firstVisibleRate = (firstVisibleScroll - elementTop) * parallaxSpeed
      const lastVisibleRate = element.clientHeight * parallaxSpeed
      const topOverscan =
        Math.ceil(Math.max(0, firstVisibleRate, lastVisibleRate)) + 1
      const bottomOverscan =
        Math.ceil(Math.max(0, -firstVisibleRate, -lastVisibleRate)) + 1
      backgroundElement.style.top = `-${topOverscan}px`
      backgroundElement.style.bottom = `-${bottomOverscan}px`
      element.style.backgroundPosition = backgroundPosition
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        backgroundElement.style.transform = `translate3d(0, ${rate}px, 0)`
      }
      return
    }

    if (parallaxLayerId) {
      backgroundElement.style.transform = ''
      backgroundElement.style.top = ''
      backgroundElement.style.bottom = ''
    }
    if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
      element.style.backgroundPosition = `center ${rate}px`
    }
  }, [backgroundAttachment, backgroundPosition, parallaxLayerId, parallaxSpeed])

  const setupBackground = useCallback(async () => {
    if (!backgroundImage || isBackgroundLoadedRef.current) return

    try {
      const element = document.getElementById(memoizedContainerId)
      const backgroundElement = parallaxLayerId
        ? document.getElementById(parallaxLayerId)
        : element
      if (element && backgroundElement) {
        elementRef.current = element
        backgroundElementRef.current = backgroundElement

        element.style.backgroundImage = `url(${backgroundImage})`
        element.style.backgroundSize = backgroundSize
        element.style.backgroundPosition = backgroundPosition
        element.style.backgroundRepeat = backgroundRepeat
        if (parallaxLayerId) {
          backgroundElement.style.backgroundImage = `url(${backgroundImage})`
          backgroundElement.style.backgroundSize = backgroundSize
          backgroundElement.style.backgroundPosition = backgroundPosition
          backgroundElement.style.backgroundRepeat = backgroundRepeat
        }
        
        if (backgroundAttachment === 'parallax') {
          element.style.backgroundAttachment = 'scroll'
          backgroundElement.style.backgroundAttachment = 'scroll'
          window.addEventListener('scroll', handleScroll, { passive: true })
          window.addEventListener('resize', handleScroll)
          handleScroll()
        } else {
          element.style.backgroundAttachment = backgroundAttachment
          backgroundElement.style.backgroundAttachment = backgroundAttachment
        }
        
        isBackgroundLoadedRef.current = true
      }
    } catch (error) {
      console.error('Failed to load background image:', error)
    }
  }, [backgroundImage, memoizedContainerId, backgroundSize, backgroundPosition, backgroundRepeat, backgroundAttachment, parallaxLayerId, handleScroll])

  useEffect(() => {
    setupBackground()

    return () => {
      isBackgroundLoadedRef.current = false
      if (backgroundAttachment === 'parallax') {
        window.removeEventListener('scroll', handleScroll)
        window.removeEventListener('resize', handleScroll)
      }
      if (elementRef.current) {
        elementRef.current.style.backgroundPosition = backgroundPosition
      }
      if (parallaxLayerId && backgroundElementRef.current) {
        backgroundElementRef.current.style.transform = ''
        backgroundElementRef.current.style.top = ''
        backgroundElementRef.current.style.bottom = ''
      }
    }
  }, [setupBackground, backgroundAttachment, handleScroll, backgroundPosition, parallaxLayerId])

  const resetBackground = useCallback(() => {
    isBackgroundLoadedRef.current = false
    if (backgroundAttachment === 'parallax') {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
    if (elementRef.current) {
      elementRef.current.style.backgroundPosition = backgroundPosition
    }
    if (parallaxLayerId && backgroundElementRef.current) {
      backgroundElementRef.current.style.transform = ''
      backgroundElementRef.current.style.top = ''
      backgroundElementRef.current.style.bottom = ''
    }
  }, [backgroundAttachment, backgroundPosition, handleScroll, parallaxLayerId])

  return { resetBackground }
}
