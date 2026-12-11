import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && items[activeIndex]
  const currentItem = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length)
      }
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, activeIndex, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${currentItem.title} — Lookbook Preview`}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#25232A]/94 px-4 py-6 backdrop-blur-xl sm:p-8"
        >
          <div className="mx-auto flex min-h-full max-w-5xl flex-col justify-between">
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between pb-4 text-[#F7F6F2]"
            >
              <span className="rounded-full bg-[#F7F6F2]/10 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F7F6F2]/85">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')} · {currentItem.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F6F2]/20 bg-[#F7F6F2]/10 text-[#F7F6F2] transition-colors hover:bg-[#C58E9B] hover:text-[#25232A] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Content */}
            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="my-auto grid w-full items-center gap-6 py-4 md:grid-cols-12 md:gap-10"
            >
              <div className="flex items-center justify-center md:col-span-7 lg:col-span-8">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="max-h-[46vh] w-auto rounded-2xl border border-[#F7F6F2]/15 object-contain shadow-beauty md:max-h-[72vh]"
                />
              </div>

              <div className="text-[#F7F6F2] md:col-span-5 lg:col-span-4">
                <span className="inline-block rounded-full bg-[#C58E9B]/25 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C58E9B]">
                  {currentItem.category}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-normal italic sm:text-4xl">
                  {currentItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F6F2]/80">
                  {currentItem.caption}
                </p>
                <p className="mt-5 border-t border-[#F7F6F2]/15 pt-4 text-[11px] tracking-[0.16em] uppercase text-[#B9B0C9]">
                  {currentItem.credit}
                </p>

                {/* Prev / Next Navigation */}
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous look"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F6F2]/25 text-[#F7F6F2] transition-colors hover:border-[#C58E9B] hover:bg-[#C58E9B] hover:text-[#25232A] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next look"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F6F2]/25 text-[#F7F6F2] transition-colors hover:border-[#C58E9B] hover:bg-[#C58E9B] hover:text-[#25232A] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            <div className="pt-2" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
