import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { EDUCATORS } from '../data/academyConfig'

export default function EducatorsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const educator = EDUCATORS[activeIndex]

  return (
    <section
      id="educators"
      className="bg-tinted-atelier relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D69FAE]" />
              Master Educators
            </span>
            <h2 className="heading-section mt-3 font-serif font-normal text-[#F7F6F2] sm:mt-4">
              Guided by{' '}
              <span className="italic text-[#D69FAE]">Working Artists</span>.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {EDUCATORS.map((item, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all sm:px-5 cursor-pointer ${
                    selected
                      ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B] shadow-beauty-sm'
                      : 'border-[#F7F6F2]/20 bg-[#25232A]/60 text-[#F7F6F2]/75 hover:border-[#D69FAE] hover:text-[#F7F6F2]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')} · {item.role.split(' ')[0]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Portrait & Bio */}
        <div className="mt-10 grid items-center gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 hidden rounded-3xl bg-gradient-to-tr from-[#C58E9B]/18 via-[#B9B0C9]/14 to-transparent blur-2xl md:block"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={educator.id}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.4 }}
                className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#F7F6F2]/12 bg-[#25232A] p-2 shadow-beauty sm:max-w-md lg:max-w-none"
              >
                <img
                  src={educator.image}
                  alt={educator.name}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={educator.id + '-bio'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <span className="inline-block rounded-full bg-[#B9B0C9]/20 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                  Verified Educator Profile · Placeholder
                </span>

                <h3 className="mt-4 font-serif text-3xl font-normal text-[#F7F6F2] sm:text-5xl">
                  {educator.name}
                </h3>
                <p className="mt-1.5 font-serif text-xl italic text-[#D69FAE] sm:text-2xl">
                  {educator.role}
                </p>

                <div className="mt-6 grid gap-5 border-y border-[#F7F6F2]/12 py-5 sm:mt-8 sm:grid-cols-2 sm:py-6">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                      Experience
                    </span>
                    <p className="mt-1 text-sm text-[#F7F6F2]/85">
                      {educator.experience}
                    </p>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                      Specialization
                    </span>
                    <p className="mt-1 text-sm text-[#F7F6F2]/85">
                      {educator.specialization}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#F7F6F2]/78 sm:mt-6 sm:text-base">
                  {educator.biography}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
