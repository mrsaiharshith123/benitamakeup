import { AnimatePresence, motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  BEFORE_AFTER_PAIR,
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_ITEMS,
} from '../data/academyConfig'
import BeforeAfterSlider from './BeforeAfterSlider'
import LightboxModal from './LightboxModal'

export default function LookbookSection({ onModalOpenChange }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return LOOKBOOK_ITEMS
    return LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const openLightbox = (index) => {
    setLightboxIndex(index)
    onModalOpenChange?.(index !== null)
  }

  return (
    <section
      id="lookbook"
      className="bg-pearl-glow relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-5%] hidden h-80 w-80 rounded-full bg-[#C58E9B]/14 blur-[100px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D69FAE]" />
              Interactive Lookbook
            </span>
            <h2 className="heading-section mt-3 font-serif font-normal text-[#F7F6F2] sm:mt-4">
              Portfolio, Texture &{' '}
              <span className="italic text-[#D69FAE]">Transformation</span>.
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-relaxed text-[#F7F6F2]/72">
            Explore real beauty looks across bridal, editorial, glam, party, and
            student training—plus an interactive finish comparison below.
          </p>
        </div>

        {/* Before / After Comparison Slider */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mt-10 sm:mt-12"
        >
          <BeforeAfterSlider pair={BEFORE_AFTER_PAIR} />
        </motion.div>

        {/* Category Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-b border-[#F7F6F2]/12 pb-4 sm:mt-16 sm:flex-row sm:items-center sm:pb-5">
          <div className="flex flex-wrap gap-2">
            {LOOKBOOK_CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[40px] rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors sm:px-4 cursor-pointer ${
                    active
                      ? 'text-[#18161B]'
                      : 'bg-[#F7F6F2]/[0.06] text-[#F7F6F2]/75 hover:bg-[#B9B0C9]/20 hover:text-[#F7F6F2]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lookbookCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F7F6F2]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>

          <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#B9B0C9]">
            Showing {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'Look' : 'Looks'}
          </span>
        </div>

        {/* Responsive Asymmetric Gallery */}
        <motion.div layout className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative ${
                  activeCategory === 'All'
                    ? item.spanClass
                    : 'md:col-span-6 lg:col-span-4'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`Open ${item.title} in full-screen lightbox`}
                  className="relative block w-full overflow-hidden rounded-2xl border border-[#F7F6F2]/12 bg-[#25232A] text-left transition-shadow duration-500 hover:shadow-beauty cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`aspect-[4/4.2] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 ${
                      activeCategory === 'All' ? `md:${item.aspect}` : 'md:aspect-[3/4]'
                    }`}
                  />

                  <span className="absolute top-3 left-3 rounded-full bg-[#18161B]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] backdrop-blur-sm">
                    {item.category}
                  </span>

                  <span className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#18161B]/80 text-[#F7F6F2] backdrop-blur-sm transition-colors group-hover:bg-[#D69FAE] group-hover:text-[#18161B]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="mt-3 px-1">
                  <h3 className="font-serif text-xl text-[#F7F6F2]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#F7F6F2]/68">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => openLightbox(null)}
        onNavigate={(nextIdx) => openLightbox(nextIdx)}
      />
    </section>
  )
}
