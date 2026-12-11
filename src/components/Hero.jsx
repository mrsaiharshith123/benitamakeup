import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ACADEMY_INFO } from '../data/academyConfig'

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [enableDesktopParallax, setEnableDesktopParallax] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
    )
    const update = () => setEnableDesktopParallax(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', enableDesktopParallax ? '10%' : '0%']
  )

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      id="home"
      ref={sectionRef}
      /* Mobile-first: generous top margin clearing fixed header cleanly (pt-24 = 96px vs 68px header); desktop lg+ identical */
      className="hero-theme relative flex flex-col justify-between overflow-hidden pt-24 pb-7 sm:pt-28 sm:pb-8 lg:min-h-screen lg:pt-32 lg:pb-10"
    >
      {/* Subtle Ambient Orbs (Desktop only for zero mobile GPU overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[6%] hidden h-80 w-80 rounded-full bg-[#C58E9B]/22 blur-[95px] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-[4%] hidden h-72 w-72 rounded-full bg-[#B9B0C9]/24 blur-[95px] lg:block"
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Typography + Primary Actions (Top on Mobile, Left on Desktop) */}
          <div className="lg:col-span-6">
            {/* Eyebrow: Mobile uses "Professional Makeup Courses"; Desktop preserved */}
            <motion.p
              {...fadeUp(0.15)}
              className="text-[11px] font-semibold tracking-[0.2em] uppercase sm:tracking-[0.24em]"
              style={{ color: 'var(--hero-accent)' }}
            >
              <span className="lg:hidden">Professional Makeup Courses</span>
              <span className="hidden lg:inline">{ACADEMY_INFO.name}</span>
            </motion.p>

            {/* Bold Minimal Headline (clamp scaling via .heading-hero) */}
            <motion.h1
              {...fadeUp(0.22)}
              className="heading-hero mt-2 font-serif font-normal tracking-tight sm:mt-4 lg:mt-5"
              style={{ color: 'var(--hero-text)' }}
            >
              <span className="block py-0.5">Artistry</span>
              <span className="block py-0.5">
                <span className="italic" style={{ color: 'var(--hero-accent)' }}>
                  Begins
                </span>{' '}
                Here.
              </span>
            </motion.h1>

            {/* Supporting Copy: line-height 1.6, max-width 32ch on mobile, softer muted token */}
            <motion.p
              {...fadeUp(0.35)}
              className="mt-3 max-w-[32ch] text-base leading-[1.6] sm:mt-5 sm:max-w-sm sm:text-lg sm:leading-relaxed"
              style={{ color: 'var(--hero-muted)' }}
            >
              {ACADEMY_INFO.supportingLine}
            </motion.p>

            {/* CTAs: Stacked full-width (12px gap, 52px min-height) on mobile; row on sm+/desktop */}
            <motion.div
              {...fadeUp(0.45)}
              className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('#courses')}
                className="hero-primary-btn group inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors shadow-beauty-sm sm:min-h-[48px] sm:w-auto sm:px-7 sm:tracking-[0.16em] cursor-pointer"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#lookbook')}
                className="hero-secondary-btn inline-flex min-h-[52px] w-full items-center justify-center whitespace-nowrap rounded-full px-5 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors sm:min-h-[48px] sm:w-auto sm:px-7 sm:tracking-[0.16em] cursor-pointer"
              >
                View Our Work
              </button>
            </motion.div>

            {/* Mobile-Only Trust Row under buttons (dots stay attached to wrapped item; placeholder numbers) */}
            <motion.p
              {...fadeUp(0.55)}
              aria-label="Academy highlights"
              className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium leading-snug lg:hidden"
              style={{ color: 'var(--hero-trust)' }}
            >
              <span>500+ Students Trained</span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">•</span>
                <span>Certified Trainers</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">•</span>
                <span>Bridal &amp; Party Makeup</span>
              </span>
            </motion.p>
          </div>

          {/* Asymmetric Editorial Portrait Composition */}
          <div className="relative lg:col-span-6">
            {/* Mobile: full content width (no narrower max-w cap); Desktop: unchanged max-w-[490px] */}
            <div className="relative w-full sm:mx-auto sm:max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[490px]">
              {/* Soft Ambient Radial Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-[#C58E9B]/26 via-[#B9B0C9]/20 to-transparent blur-lg sm:-inset-5 sm:blur-xl"
              />

              {/* Offset Secondary Corner Detail (Desktop only) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="hero-card-detail hidden overflow-hidden rounded-2xl p-2 shadow-beauty-sm lg:absolute lg:-bottom-6 lg:-left-16 lg:z-20 lg:block lg:w-44"
              >
                <img
                  src={ACADEMY_INFO.heroDetailImage}
                  alt="Precision lipstick application detail"
                  width={400}
                  height={500}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
              </motion.div>

              {/* Main Portrait: 4/5 aspect on mobile with object-[center_25%] face focus; lg+ identical */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="hero-portrait-frame relative overflow-hidden rounded-3xl bg-[#25232A]/5 sm:rounded-t-[10rem] sm:rounded-b-[2rem]"
              >
                <motion.div style={{ y: imageY }}>
                  <img
                    src={ACADEMY_INFO.heroPortrait}
                    alt="Soft-glam beauty editorial portrait featuring rose-taupe eyeshadow and feathered brows"
                    width={1200}
                    height={1500}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover object-[center_25%] sm:aspect-[3/4] lg:object-top"
                  />
                </motion.div>

                {/* Mobile-only tasteful corner glass badge away from the face and away from bottom-right WhatsApp button */}
                <div
                  className="pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1.5 backdrop-blur-md lg:hidden"
                  style={{
                    backgroundColor: 'var(--hero-badge-bg)',
                    border: '1px solid var(--hero-badge-border)',
                  }}
                >
                  <span
                    className="block text-[10px] font-medium tracking-[0.14em] uppercase"
                    style={{ color: 'var(--hero-badge-text)' }}
                  >
                    Certified Courses · Limited Seats
                  </span>
                </div>

                {/* Desktop Floating Label (preserved untouched) */}
                <div className="pointer-events-none absolute right-4 bottom-4 hidden rounded-full border border-[#F7F6F2]/40 bg-[#25232A]/75 px-3.5 py-1.5 backdrop-blur-md lg:block">
                  <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#F7F6F2]">
                    Editorial Artistry
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Subtle Scroll Footer Strip (preserved untouched) */}
      <div
        className="relative z-10 mx-auto mt-8 hidden w-full max-w-7xl items-center justify-between border-t px-8 pt-5 lg:flex lg:px-12"
        style={{ borderColor: 'var(--hero-divider)' }}
      >
        <span
          className="text-[10px] font-medium tracking-[0.22em] uppercase"
          style={{ color: 'var(--hero-trust)' }}
        >
          Bridal · Editorial · Pro Mastery · Self-Grooming
        </span>

        <button
          type="button"
          onClick={() => onNavigate('#about')}
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors cursor-pointer"
          style={{ color: 'var(--hero-muted)' }}
        >
          <span>Scroll</span>
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full border transition-colors group-hover:border-[#C58E9B]"
            style={{ borderColor: 'var(--hero-secondary-border)' }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </section>
  )
}
