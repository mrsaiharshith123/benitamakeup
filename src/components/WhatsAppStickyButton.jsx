import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { buildWhatsAppUrl } from '../data/academyConfig'

export default function WhatsAppStickyButton({ selectedCourse, hidden }) {
  const prefersReducedMotion = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(false)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const syncViewport = () => setIsDesktop(mq.matches)
    const onScroll = () => setScrolledPastHero(window.scrollY > 140)

    syncViewport()
    onScroll()

    mq.addEventListener('change', syncViewport)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      mq.removeEventListener('change', syncViewport)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (hidden) return null

  const shouldHideOnDesktopTop = isDesktop && !scrolledPastHero

  return (
    <motion.a
      href={buildWhatsAppUrl(selectedCourse, true)}
      target="_blank"
      rel="noopener noreferrer"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{
        opacity: shouldHideOnDesktopTop ? 0 : 1,
        y: 0,
      }}
      transition={{ duration: 0.3 }}
      aria-label="Enquire on WhatsApp"
      aria-hidden={shouldHideOnDesktopTop}
      tabIndex={shouldHideOnDesktopTop ? -1 : 0}
      /* Mobile: compact 48x48 circular icon-only pinned bottom-right with safe-area inset; Desktop: hidden at Hero y=0 so it never overlaps Scroll button */
      className={`fixed right-4 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C58E9B]/55 bg-[#25232A] p-0 text-xs font-semibold tracking-[0.12em] uppercase text-[#F7F6F2] shadow-beauty transition-colors hover:bg-[#C58E9B] hover:text-[#25232A] sm:right-6 sm:bottom-6 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-5 sm:py-3 ${
        shouldHideOnDesktopTop ? 'lg:pointer-events-none lg:invisible' : 'lg:pointer-events-auto lg:visible'
      }`}
    >
      <MessageCircle className="h-5 w-5 text-[#C58E9B] sm:h-4 sm:w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  )
}
