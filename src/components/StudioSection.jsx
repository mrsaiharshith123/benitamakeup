import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { STUDIO_HIGHLIGHTS } from '../data/academyConfig'

export default function StudioSection() {
  const [activeId, setActiveId] = useState(STUDIO_HIGHLIGHTS[0].id)
  const current =
    STUDIO_HIGHLIGHTS.find((item) => item.id === activeId) || STUDIO_HIGHLIGHTS[0]

  return (
    <section
      id="studio"
      className="bg-pearl-glow relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D69FAE]" />
              The Studio Space
            </span>
            <h2 className="heading-section mt-3 font-serif font-normal text-[#F7F6F2] sm:mt-4">
              Designed For{' '}
              <span className="italic text-[#D69FAE]">Calm Focus</span> &
              Precision.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F7F6F2]/72">
            An organized, daylight-balanced studio environment created for
            live artistry demonstrations, tool sanitation, and guided practice.
          </p>
        </div>

        {/* Studio Stage */}
        <div className="mt-10 sm:mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#F7F6F2]/12 bg-[#25232A] shadow-beauty">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <img
                  src={current.image}
                  alt={current.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18161B]/92 via-[#18161B]/45 to-transparent p-5 pt-16 text-[#F7F6F2] sm:p-10">
                  <span className="inline-block rounded-full bg-[#F7F6F2]/15 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F7F6F2] backdrop-blur-sm">
                    {current.label}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-normal italic sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 hidden max-w-xl text-sm leading-relaxed text-[#F7F6F2]/80 sm:block">
                    {current.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Space Selector Pills */}
          <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-3">
            {STUDIO_HIGHLIGHTS.map((item) => {
              const isSelected = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`min-h-[52px] rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B] shadow-beauty-sm'
                      : 'border-[#F7F6F2]/12 bg-[#25232A]/70 text-[#F7F6F2] hover:border-[#B9B0C9]/50 hover:bg-[#25232A]'
                  }`}
                >
                  <span
                    className={`block text-[10px] font-semibold tracking-[0.2em] uppercase ${
                      isSelected ? 'text-[#25232A]/70' : 'text-[#D69FAE]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-1 block font-serif text-lg">
                    {item.title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
