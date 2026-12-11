import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { COURSES } from '../data/academyConfig'
import CourseDetailModal from './CourseDetailModal'

export default function CoursesSection({ onEnquireCourse, onModalOpenChange }) {
  const [activeId, setActiveId] = useState(COURSES[0].id)
  const [modalCourse, setModalCourse] = useState(null)

  const activeCourse =
    COURSES.find((item) => item.id === activeId) || COURSES[0]

  const openModal = (course) => {
    setModalCourse(course)
    onModalOpenChange?.(Boolean(course))
  }

  return (
    <section
      id="courses"
      className="bg-tinted-atelier relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
              <Sparkles className="h-3.5 w-3.5" />
              Course Discovery
            </span>
            <h2 className="heading-section mt-3 font-serif font-normal text-[#F7F6F2] sm:mt-4">
              Four Pathways to{' '}
              <span className="italic text-[#D69FAE]">Studio Mastery</span>.
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-relaxed text-[#F7F6F2]/72">
            Tap any track to preview its artistry focus. Confirmed cohort
            schedules and fee details are shared upon enquiry.
          </p>
        </div>

        {/* Mobile-First Track Selector + Desktop Split Showcase */}
        <div className="mt-10 grid items-start gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Compact 2x2 Track Buttons on Phone, Stacked List on Desktop */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5 lg:grid-cols-1">
            {COURSES.map((course) => {
              const isSelected = course.id === activeId
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveId(course.id)}
                  className={`group relative flex min-h-[56px] w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 sm:min-h-[72px] sm:p-5 cursor-pointer ${
                    isSelected
                      ? 'border-[#C58E9B]/70 bg-[#25232A] text-[#F7F6F2] shadow-beauty-sm'
                      : 'border-[#F7F6F2]/12 bg-[#25232A]/45 text-[#F7F6F2]/78 hover:border-[#B9B0C9]/50 hover:bg-[#25232A]/80'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="courseActiveRail"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="hidden lg:block lg:absolute lg:inset-y-3 lg:left-0 lg:w-1 lg:rounded-full lg:bg-[#D69FAE]"
                    />
                  )}

                  <div className="lg:pl-2">
                    <span className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#D69FAE] sm:text-[10px]">
                      {course.index}
                      <span className="hidden sm:inline"> · {course.eyebrow}</span>
                    </span>
                    <h3 className="mt-0.5 font-serif text-lg leading-tight font-normal text-[#F7F6F2] sm:mt-1 sm:text-2xl">
                      <span className="sm:hidden">{course.shortLabel}</span>
                      <span className="hidden sm:inline">{course.title}</span>
                    </h3>
                  </div>

                  <span
                    className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:flex ${
                      isSelected
                        ? 'border-[#D69FAE] bg-[#D69FAE] text-[#18161B]'
                        : 'border-[#F7F6F2]/20 text-[#F7F6F2]/60'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Course Showcase Card */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 hidden rounded-[2.5rem] bg-gradient-to-br from-[#C58E9B]/16 via-[#B9B0C9]/14 to-transparent blur-2xl md:block"
            />

            <AnimatePresence mode="wait">
              <motion.article
                key={activeCourse.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-[#F7F6F2]/12 bg-[#25232A] shadow-beauty"
              >
                <div className="grid sm:grid-cols-12">
                  <div className="relative overflow-hidden sm:col-span-5">
                    <img
                      src={activeCourse.image}
                      alt={activeCourse.title}
                      className="aspect-[4/3] h-full w-full object-cover object-top sm:aspect-auto"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-8">
                    <div>
                      <span className="inline-block rounded-full bg-[#B9B0C9]/20 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                        {activeCourse.eyebrow}
                      </span>

                      <h3 className="mt-3 font-serif text-2xl font-normal text-[#F7F6F2] sm:text-3xl">
                        {activeCourse.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#F7F6F2]/75">
                        {activeCourse.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#F7F6F2]/12 pt-4">
                        {activeCourse.artistryPillars.slice(0, 3).map((pillar) => (
                          <li
                            key={pillar}
                            className="flex items-start gap-2.5 text-xs text-[#F7F6F2]/80"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D69FAE]" />
                            <span>{pillar}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-[#F7F6F2]/8 bg-[#18161B]/60 p-3 text-xs">
                        <div>
                          <span className="block text-[9px] font-semibold tracking-[0.18em] uppercase text-[#B9B0C9]/80">
                            Duration
                          </span>
                          <span className="mt-0.5 block text-[#F7F6F2]/85">
                            {activeCourse.duration}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-semibold tracking-[0.18em] uppercase text-[#B9B0C9]/80">
                            Tuition Fee
                          </span>
                          <span className="mt-0.5 block text-[#F7F6F2]/85">
                            {activeCourse.fee}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:gap-3">
                      <button
                        type="button"
                        onClick={() => openModal(activeCourse)}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F7F6F2] px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#18161B] transition-colors hover:bg-[#D69FAE] cursor-pointer"
                      >
                        Learn More
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEnquireCourse(activeCourse.title, true)}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full border border-[#F7F6F2]/28 px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#D69FAE] hover:bg-[#D69FAE]/15 cursor-pointer"
                      >
                        Request Demo
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Course Discovery Modal */}
      <CourseDetailModal
        course={modalCourse}
        onClose={() => openModal(null)}
        onEnquire={onEnquireCourse}
      />
    </section>
  )
}
