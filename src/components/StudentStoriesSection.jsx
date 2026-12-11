import { motion } from 'framer-motion'
import { STUDENT_SHOWCASE_SLOTS } from '../data/academyConfig'

export default function StudentStoriesSection() {
  return (
    <section
      id="student-stories"
      className="bg-charcoal-glow relative overflow-hidden py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] hidden h-80 w-80 rounded-full bg-[#C58E9B]/18 blur-[110px] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[5%] hidden h-72 w-72 rounded-full bg-[#B9B0C9]/16 blur-[100px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F7F6F2]/12 pb-6 sm:pb-8 lg:flex-row lg:items-end lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C58E9B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C58E9B]" />
              Student Stories
            </span>
            <h2 className="heading-section mt-3 font-serif font-normal text-[#F7F6F2] sm:mt-4">
              Journeys &{' '}
              <span className="italic text-[#B9B0C9]">Student Work</span>.
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-relaxed text-[#F7F6F2]/70">
            Dedicated showcase reserved exclusively for verified alumni
            portraits, student practice work, and authentic graduate milestones.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-2 lg:gap-10">
          {STUDENT_SHOWCASE_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="grid items-center gap-5 rounded-3xl border border-[#F7F6F2]/12 bg-[#F7F6F2]/[0.05] p-4 sm:grid-cols-12 sm:gap-6 sm:p-7"
            >
              <div className="overflow-hidden rounded-2xl border border-[#F7F6F2]/12 sm:col-span-5">
                <img
                  src={slot.image}
                  alt={slot.courseTaken}
                  loading="lazy"
                  className="aspect-[4/4.2] w-full object-cover object-top transition-transform duration-700 hover:scale-105 sm:aspect-[3/4]"
                />
              </div>

              <div className="sm:col-span-7">
                <span className="inline-block rounded-full bg-[#C58E9B]/20 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C58E9B]">
                  {slot.courseTaken}
                </span>

                <blockquote className="mt-4 font-serif text-lg leading-relaxed italic text-[#F7F6F2]/95 sm:text-xl">
                  “{slot.quote}”
                </blockquote>

                <div className="mt-5 border-t border-[#F7F6F2]/12 pt-4">
                  <p className="text-sm font-semibold text-[#F7F6F2]">
                    {slot.studentName}
                  </p>
                  <p className="mt-1 text-xs text-[#B9B0C9]">
                    {slot.achievement}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
