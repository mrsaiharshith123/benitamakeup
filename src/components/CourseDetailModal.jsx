import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { useEffect } from 'react'
import { buildWhatsAppUrl } from '../data/academyConfig'

export default function CourseDetailModal({ course, onClose, onEnquire }) {
  useEffect(() => {
    if (!course) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [course, onClose])

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#141217]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="flex min-h-full items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="course-modal-title"
              className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#F7F6F2]/14 bg-[#25232A] text-[#F7F6F2] shadow-beauty md:grid-cols-12"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close course details"
                className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F6F2]/25 bg-[#18161B]/80 text-[#F7F6F2] backdrop-blur-sm transition-colors hover:bg-[#D69FAE] hover:text-[#18161B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Portrait */}
              <div className="relative md:col-span-5">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-64 w-full object-cover object-top md:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18161B]/90 via-[#18161B]/35 to-transparent p-6 text-[#F7F6F2]">
                  <span className="inline-block rounded-full bg-[#D69FAE] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#18161B]">
                    Track {course.index}
                  </span>
                  <p className="mt-2 font-serif text-2xl italic">
                    {course.eyebrow}
                  </p>
                </div>
              </div>

              {/* Right Content */}
              <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-7">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D69FAE]">
                    Benita Makeup Academy · Program Brief
                  </p>
                  <h3
                    id="course-modal-title"
                    className="mt-2 font-serif text-3xl font-normal text-[#F7F6F2] sm:text-4xl"
                  >
                    {course.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#F7F6F2]/78">
                    {course.shortDescription}
                  </p>

                  {/* Transparent Placeholders */}
                  <div className="mt-6 grid gap-3 rounded-2xl border border-[#F7F6F2]/10 bg-[#18161B]/75 p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B9B0C9]">
                        Duration
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#F7F6F2]">
                        {course.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B9B0C9]">
                        Tuition / Fee
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#F7F6F2]">
                        {course.fee}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B9B0C9]">
                        Certification
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#F7F6F2]">
                        {course.certification}
                      </p>
                    </div>
                  </div>

                  {/* Focus List */}
                  <div className="mt-6">
                    <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#B9B0C9]">
                      Core Artistry Focus
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {course.artistryPillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-start gap-3 text-sm text-[#F7F6F2]/85"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D69FAE]" />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-8 flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      onEnquire(course.title, true)
                      onClose()
                    }}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F7F6F2] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#18161B] transition-colors hover:bg-[#D69FAE] cursor-pointer"
                  >
                    Book Demo / Enquire
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(course.title, false)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#F7F6F2]/28 bg-transparent px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#D69FAE] hover:bg-[#D69FAE]/15"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D69FAE]" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
