import { motion } from 'framer-motion'

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Dermal-First Preparation',
    detail:
      'Understanding skin barrier hydration, texture balance, and true undertones before picking up pigment.',
  },
  {
    index: '02',
    title: 'Modern Lighting Literacy',
    detail:
      'Calibrating finishes across daylight, flash photography, and soft studio strobes without heaviness.',
  },
  {
    index: '03',
    title: 'Intentional Mentorship',
    detail:
      'Deliberate technique demonstrations paired with guided studio practice so skills stay adaptable.',
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-pearl-glow relative overflow-hidden border-t border-[#F7F6F2]/10 py-16 text-[#F7F6F2] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Spacious Manifesto Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D69FAE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D69FAE]" />
            About The Academy
          </span>

          <h2 className="heading-section mt-4 font-serif font-normal text-[#F7F6F2]">
            Beauty education grounded in{' '}
            <span className="italic text-[#D69FAE]">quiet precision</span> and
            modern studio craft.
          </h2>
        </motion.div>

        {/* Asymmetrical 3-Column Layout */}
        <div className="mt-10 grid items-start gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Real Macro Artistry Photo */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 hidden rounded-3xl bg-[#B9B0C9]/14 blur-2xl md:block"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
              className="relative overflow-hidden rounded-3xl border border-[#F7F6F2]/10 bg-[#25232A] shadow-beauty"
            >
              <img
                src="/images/stock-artist-1.jpg"
                alt="Close-up of fine makeup brush applying shimmering bronze eyeshadow"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
          </div>

          {/* Center Philosophy Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="flex flex-col justify-between lg:col-span-3"
          >
            <p className="text-sm leading-relaxed text-[#F7F6F2]/78 sm:text-[15px]">
              Benita Makeup Academy replaces rigid formulas with thoughtful
              studio observation. Students learn why tones shift under camera
              light, how textures blend seamlessly, and why restraint creates
              timeless impact.
            </p>

            <div className="mt-6 rounded-2xl border border-[#C58E9B]/30 bg-[#C58E9B]/10 p-4 sm:p-5">
              <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D69FAE]">
                Verified Milestones · Placeholder
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F7F6F2]/80">
                [Add verified founding year, studio honors, or alumni milestones
                inside <code className="font-mono">academyConfig.js</code>.]
              </p>
            </div>
          </motion.div>

          {/* Right Open Pillar Index */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="divide-y divide-[#F7F6F2]/12 border-y border-[#F7F6F2]/12 lg:col-span-4"
          >
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-5 first:pt-2 last:pb-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#D69FAE]">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif text-xl text-[#F7F6F2] sm:text-2xl">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2 pl-7 text-xs leading-relaxed text-[#F7F6F2]/70 sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
