import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ACADEMY_INFO, NAV_ITEMS } from '../data/academyConfig'

export default function Navbar({ activeSection, onNavigate, onEnquireClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'site-header--scrolled border-b border-[#25232A]/10 bg-[#F7F6F2]/94 py-2.5 backdrop-blur-md shadow-beauty-sm lg:py-3'
          : 'bg-[#F7F6F2]/75 py-3 backdrop-blur-sm lg:bg-transparent lg:py-5 lg:backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Compact Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#25232A]/15 bg-[#F7F6F2] transition-transform duration-500 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={ACADEMY_INFO.logo}
              alt={`${ACADEMY_INFO.name} logo`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="site-header-brand font-serif text-base tracking-wide text-[#25232A] sm:text-xl">
              Benita
            </span>
            <span className="site-header-sub mt-0.5 text-[8px] font-medium tracking-[0.22em] uppercase text-[#25232A]/60 sm:text-[9px] sm:tracking-[0.26em]">
              Makeup Academy
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-2 text-[12px] font-medium tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'site-header-link text-[#25232A]'
                    : 'site-header-link-muted text-[#25232A]/55 hover:text-[#25232A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavDot"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-full rounded-full bg-[#C58E9B]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Actions (Enquire always visible even on 360px phones + Mobile Hamburger) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onEnquireClick}
            className="site-header-cta inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#25232A] px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F7F6F2] transition-colors hover:bg-[#C58E9B] hover:text-[#25232A] sm:min-h-[44px] sm:px-5 sm:py-2.5 sm:text-[11px] cursor-pointer"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="site-header-menu-btn inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25232A]/15 bg-[#F7F6F2] text-[#25232A] transition-colors hover:border-[#C58E9B] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#F7F6F2]/12 bg-[#18161B] shadow-beauty lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-6">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[48px] items-center justify-between border-b border-[#F7F6F2]/10 py-3 font-serif text-2xl text-[#F7F6F2]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D69FAE]">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onEnquireClick()
                }}
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F7F6F2] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#18161B] transition-colors hover:bg-[#D69FAE] cursor-pointer"
              >
                Book Demo / Enquire
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
