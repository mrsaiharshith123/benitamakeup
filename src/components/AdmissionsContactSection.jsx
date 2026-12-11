import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { ACADEMY_INFO, COURSES, buildWhatsAppUrl } from '../data/academyConfig'

const SCHEDULES = [
  'Weekday Batch',
  'Weekend Intensive',
  'Flexible / Discuss',
]

function InstagramMark({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function AdmissionsContactSection({
  course,
  onCourseChange,
  demoRequested,
  onDemoRequestedChange,
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [schedule, setSchedule] = useState(SCHEDULES[0])
  const [errors, setErrors] = useState({})
  const [submittedRecord, setSubmittedRecord] = useState(null)

  const validate = () => {
    const nextErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    const digitsOnly = phone.replace(/\D/g, '')
    if (!digitsOnly || digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 8–15 digit phone number.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmittedRecord({
      referenceId: `BMA-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      course,
      schedule,
      demoRequested,
    })
  }

  const whatsappLink = buildWhatsAppUrl(course, demoRequested)

  return (
    <section
      id="contact"
      className="bg-tinted-atelier relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      {/* Subtle Rose & Lavender Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[12%] hidden h-72 w-72 rounded-full bg-[#C58E9B]/14 blur-[100px] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[8%] hidden h-72 w-72 rounded-full bg-[#B9B0C9]/14 blur-[100px] md:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Studio Contact & Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.26em] uppercase text-[#D69FAE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D69FAE]" />
              Admissions & Contact
            </span>

            <h2 className="heading-section mt-4 font-serif font-normal text-[#F7F6F2]">
              Begin Your{' '}
              <span className="italic text-[#D69FAE]">Beauty Journey</span>.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#F7F6F2]/75 sm:text-base">
              Book a studio demo session, ask about upcoming batch availability,
              or connect with our admissions desk directly via WhatsApp.
            </p>

            {/* Studio Contact List */}
            <div className="mt-8 divide-y divide-[#F7F6F2]/12 border-y border-[#F7F6F2]/12">
              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D69FAE]" />
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                    Academy Address
                  </span>
                  <p className="mt-1 text-sm text-[#F7F6F2]">
                    {ACADEMY_INFO.contact.addressLabel}
                  </p>
                  <a
                    href={ACADEMY_INFO.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F6F2]/80 underline underline-offset-4 hover:text-[#D69FAE]"
                  >
                    Open Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D69FAE]" />
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                    Phone
                  </span>
                  <p className="mt-1 text-sm text-[#F7F6F2]">
                    {ACADEMY_INFO.contact.phoneLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <InstagramMark className="mt-0.5 h-4 w-4 shrink-0 text-[#D69FAE]" />
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                    Instagram
                  </span>
                  <a
                    href={ACADEMY_INFO.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#F7F6F2] underline underline-offset-4 hover:text-[#D69FAE]"
                  >
                    {ACADEMY_INFO.contact.instagramHandle}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Ambient Rose-Highlighted WhatsApp Concierge */}
            <div className="mt-8 rounded-3xl border border-[#F7F6F2]/12 bg-[#25232A] p-6 text-[#F7F6F2] shadow-beauty">
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D69FAE]">
                WhatsApp Concierge
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#F7F6F2]/80">
                Opens WhatsApp with a pre-filled enquiry message for{' '}
                <strong className="font-semibold text-[#F7F6F2]">{course}</strong>.
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D69FAE] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#18161B] transition-colors hover:bg-[#F7F6F2]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <p className="mt-2.5 text-[10px] text-[#B9B0C9]">
                Number placeholder: {ACADEMY_INFO.contact.whatsappDisplay}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Dark Enquiry Form Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-3xl border border-[#F7F6F2]/14 bg-[#25232A] p-6 text-[#F7F6F2] shadow-beauty sm:p-10 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {!submittedRecord ? (
                <motion.form
                  key="admissions-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="border-b border-[#F7F6F2]/12 pb-5">
                    <span className="text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
                      Admissions & Demo Reservation
                    </span>
                    <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#F7F6F2]">
                      Enquire or Book a Demo Class
                    </h3>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2]/78"
                      >
                        Student Name *
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          if (errors.name)
                            setErrors((p) => ({ ...p, name: undefined }))
                        }}
                        placeholder="Enter your full name"
                        className={`mt-2 min-h-[48px] w-full rounded-xl border bg-[#18161B] px-4 py-3 text-base text-[#F7F6F2] placeholder:text-[#F7F6F2]/35 focus:outline-none sm:text-sm ${
                          errors.name
                            ? 'border-[#D69FAE] bg-[#C58E9B]/15'
                            : 'border-[#F7F6F2]/20 focus:border-[#D69FAE]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#D69FAE]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="student-phone"
                        className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2]/78"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="student-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value)
                          if (errors.phone)
                            setErrors((p) => ({ ...p, phone: undefined }))
                        }}
                        placeholder="e.g. +91 98765 43210"
                        className={`mt-2 min-h-[48px] w-full rounded-xl border bg-[#18161B] px-4 py-3 text-base text-[#F7F6F2] placeholder:text-[#F7F6F2]/35 focus:outline-none sm:text-sm ${
                          errors.phone
                            ? 'border-[#D69FAE] bg-[#C58E9B]/15'
                            : 'border-[#F7F6F2]/20 focus:border-[#D69FAE]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-[#D69FAE]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Course Selector */}
                  <div>
                    <label
                      htmlFor="course-select"
                      className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2]/78"
                    >
                      Course of Interest
                    </label>
                    <select
                      id="course-select"
                      value={course}
                      onChange={(e) => onCourseChange(e.target.value)}
                      className="mt-2 min-h-[48px] w-full rounded-xl border border-[#F7F6F2]/20 bg-[#18161B] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#D69FAE] focus:outline-none sm:text-sm"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Learning Schedule Pills */}
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2]/78">
                      Preferred Learning Schedule
                    </span>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                      {SCHEDULES.map((option) => {
                        const selected = schedule === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSchedule(option)}
                            className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                              selected
                                ? 'border-[#F7F6F2] bg-[#F7F6F2] text-[#18161B]'
                                : 'border-[#F7F6F2]/20 bg-transparent text-[#F7F6F2]/80 hover:border-[#D69FAE]'
                            }`}
                          >
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Demo Class Toggle */}
                  <div className="rounded-2xl border border-[#F7F6F2]/12 bg-[#18161B]/65 p-4">
                    <label className="flex cursor-pointer items-start gap-3.5">
                      <input
                        type="checkbox"
                        checked={demoRequested}
                        onChange={(e) =>
                          onDemoRequestedChange(e.target.checked)
                        }
                        className="mt-1 h-4 w-4 accent-[#D69FAE]"
                      />
                      <div>
                        <span className="block text-sm font-semibold text-[#F7F6F2]">
                          Request a Studio Demo Class
                        </span>
                        <span className="mt-0.5 block text-xs text-[#F7F6F2]/70">
                          Experience our vanity studio lighting, live artistry
                          demonstration, and personal counselling before
                          enrolling.
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="space-y-3 pt-1">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#F7F6F2] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#18161B] transition-colors hover:bg-[#D69FAE] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit Enquiry
                    </motion.button>
                    <p className="text-[11px] leading-relaxed text-[#F7F6F2]/60">
                      {ACADEMY_INFO.admissionsNotice}
                    </p>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="admissions-receipt"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-2"
                >
                  <div className="flex items-center justify-between border-b border-[#F7F6F2]/12 pb-5">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D69FAE] text-[#18161B]">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F7F6F2]">
                        Demo Mode · Enquiry Preview Ready
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#B9B0C9]">
                      {submittedRecord.referenceId}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl font-normal text-[#F7F6F2]">
                      Thank You,{' '}
                      <span className="italic text-[#D69FAE]">
                        {submittedRecord.name}
                      </span>
                      .
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F7F6F2]/75">
                      This frontend demonstration confirms form validation and
                      captures your details locally. Tap below to send your
                      pre-filled enquiry straight to Benita Makeup Academy on
                      WhatsApp.
                    </p>
                  </div>

                  <div className="grid gap-4 rounded-2xl border border-[#F7F6F2]/12 bg-[#18161B]/65 p-5 text-sm sm:grid-cols-2">
                    <div>
                      <span className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                        Course Selected
                      </span>
                      <span className="mt-1 block font-medium text-[#F7F6F2]">
                        {submittedRecord.course}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                        Schedule Preference
                      </span>
                      <span className="mt-1 block font-medium text-[#F7F6F2]">
                        {submittedRecord.schedule}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                        Phone Number
                      </span>
                      <span className="mt-1 block font-medium text-[#F7F6F2]">
                        {submittedRecord.phone}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] font-semibold tracking-[0.2em] uppercase text-[#B9B0C9]">
                        Demo Class Request
                      </span>
                      <span className="mt-1 block font-medium text-[#F7F6F2]">
                        {submittedRecord.demoRequested
                          ? 'Requested Studio Demo'
                          : 'Course Enquiry Only'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        submittedRecord.course,
                        submittedRecord.demoRequested
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F7F6F2] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#18161B] transition-colors hover:bg-[#D69FAE]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="min-h-[48px] rounded-full border border-[#F7F6F2]/25 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#D69FAE] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
