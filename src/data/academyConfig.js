/**
 * Benita Makeup Academy — Centralized Local Configuration
 *
 * Confirmed academy brand details:
 *   - Name: Benita Makeup Academy
 *   - Logo: /images/benita-logo.png
 *   - Core course tracks: Bridal Makeup, Editorial Makeup, Professional Makeup Mastery, Self-Grooming
 *
 * Photography: All editorial, bridal, artistry, studio, and beauty product assets
 * are verified real stock photographs sourced from Unsplash and stored locally in /public/images/.
 *
 * Unverified academy specifics (durations, fees, certifications, contact details,
 * educator biographies, and student stories) remain clearly marked as placeholders.
 */

export const ACADEMY_INFO = {
  name: 'Benita Makeup Academy',
  shortName: 'Benita',
  tagline: 'Artistry Begins Here.',
  supportingLine: 'Learn the art of professional makeup.',
  logo: '/images/benita-logo.png',
  heroPortrait: '/images/stock-hero-softglam.jpg',
  heroDetailImage: '/images/stock-self-lipstick.jpg',
  contact: {
    addressLabel: '[Academy Studio Address — Update in academyConfig.js]',
    phoneLabel: '[+91 00000 00000 — Studio Phone Placeholder]',
    whatsappDigits: '910000000000',
    whatsappDisplay: '[+91 00000 00000 — WhatsApp Placeholder]',
    instagramHandle: '@benitamakeupacademy',
    instagramUrl: 'https://instagram.com/',
    googleMapsUrl: 'https://maps.google.com/?q=Benita+Makeup+Academy',
  },
  admissionsNotice:
    'Frontend Demo Mode: No backend server is connected yet. Submitting displays a preview confirmation locally and prepares a direct WhatsApp message with your selected track.',
}

export function buildWhatsAppUrl(courseTitle = '', isDemoRequest = false) {
  const cleanDigits = ACADEMY_INFO.contact.whatsappDigits.replace(/\D/g, '')
  const intent = isDemoRequest ? 'book a Demo Class and enquire' : 'enquire'
  const text = courseTitle
    ? `Hello Benita Makeup Academy, I would like to ${intent} regarding the ${courseTitle} program.`
    : `Hello Benita Makeup Academy, I would like to ${intent} about your upcoming courses.`
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(text)}`
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'courses', label: 'Courses', href: '#courses' },
  { id: 'lookbook', label: 'Lookbook', href: '#lookbook' },
  { id: 'student-stories', label: 'Stories', href: '#student-stories' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const COURSES = [
  {
    id: 'bridal-makeup',
    index: '01',
    title: 'Bridal Makeup',
    shortLabel: 'Bridal',
    eyebrow: 'Bridal Artistry',
    shortDescription:
      'Timeless bridal skin preparation, luminous complexion craft, soft eye detailing, and long-wear finishes tailored for daylight and ceremony photography.',
    image: '/images/stock-bridal-2.jpg',
    duration: '[Duration — Confirm with Academy]',
    fee: '[Course Fee — On Enquiry]',
    certification: '[Certification Details — To Be Confirmed]',
    artistryPillars: [
      'Skin prep & long-wear hydration layering across skin types',
      'Soft-focus bridal eye work, bespoke lash placement & lip harmony',
      'Undertone calibration for daylight, flash & ceremony lighting',
      'Bridal consultation, hygiene standards & kit readiness',
    ],
  },
  {
    id: 'editorial-makeup',
    index: '02',
    title: 'Editorial Makeup',
    shortLabel: 'Editorial',
    eyebrow: 'High-Fashion & Camera',
    shortDescription:
      'High-fashion beauty concepts exploring authentic skin texture, precision pigment placement, glossy finishes, and visual storytelling for camera.',
    image: '/images/stock-editorial-1.jpg',
    duration: '[Duration — Confirm with Academy]',
    fee: '[Course Fee — On Enquiry]',
    certification: '[Certification Details — To Be Confirmed]',
    artistryPillars: [
      'Close-up camera skin finishes & editorial restraint',
      'Creative pigment blending & sculpted eye geometry',
      'Translating fashion briefs & moodboards onto live models',
      'Set discipline, lighting awareness & rapid touch-ups',
    ],
  },
  {
    id: 'pro-mastery',
    index: '03',
    title: 'Professional Makeup Mastery',
    shortLabel: 'Pro Mastery',
    eyebrow: 'Comprehensive Track',
    shortDescription:
      'A foundational-to-advanced track covering color theory, skin science, bridal craftsmanship, evening glam, and independent studio readiness.',
    image: '/images/stock-artist-1.jpg',
    duration: '[Duration — Confirm with Academy]',
    fee: '[Course Fee — On Enquiry]',
    certification: '[Certification Details — To Be Confirmed]',
    artistryPillars: [
      'Color theory, corrective neutralization & brush ergonomics',
      'Complexion artistry from sheer skin to evening glam',
      'Sanitation protocols, client communication & consultation flow',
      'Curating a purposeful professional kit without clutter',
    ],
  },
  {
    id: 'self-grooming',
    index: '04',
    title: 'Self-Grooming',
    shortLabel: 'Self-Grooming',
    eyebrow: 'Personal Artistry',
    shortDescription:
      'Guided personal beauty training focused on matching your undertone, simplifying your daily routine, and elevating effortless evening glam.',
    image: '/images/stock-self-lipstick.jpg',
    duration: '[Duration — Confirm with Academy]',
    fee: '[Course Fee — On Enquiry]',
    certification: '[Personal Workshop Track]',
    artistryPillars: [
      'Identifying personal undertone, barrier needs & true shade match',
      'Effortless 10-minute daytime complexion & brow refinement',
      'Transitioning into sculpted evening glam and statement lips',
      'Streamlining your personal makeup collection & brush care',
    ],
  },
]

export const BEFORE_AFTER_PAIR = {
  title: 'Bare Skin Prep vs. Soft-Glam Finish',
  subtitle: 'Studio Finish Comparison',
  beforeLabel: 'Bare Skin Prep',
  afterLabel: 'Soft-Glam Editorial',
  beforeImage: '/images/stock-skin-2.jpg',
  afterImage: '/images/stock-hero-softglam.jpg',
  caption:
    'Interactive contrast between clean pre-makeup skin hydration and finished rose-taupe editorial eye work with sculpted complexion detail.',
}

export const LOOKBOOK_CATEGORIES = ['All', 'Bridal', 'Editorial', 'Glam', 'Party', 'Student Work']

export const LOOKBOOK_ITEMS = [
  {
    id: 'look-bridal-traditional',
    title: 'Heritage Bridal Glamour',
    category: 'Bridal',
    image: '/images/stock-bridal-1.jpg',
    aspect: 'aspect-[3/4]',
    spanClass: 'md:col-span-5',
    caption: 'Shimmery berry-rose lids paired with sculpted brows and rich bridal lip definition.',
    credit: 'Benita Makeup Academy · Bridal',
  },
  {
    id: 'look-editorial-dewy',
    title: 'Chromatic Dewy Editorial',
    category: 'Editorial',
    image: '/images/stock-editorial-1.jpg',
    aspect: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
    caption: 'Saturated violet-cobalt pigment contrasted against hydrated glass-skin radiance.',
    credit: 'Benita Makeup Academy · Editorial',
  },
  {
    id: 'look-glam-evening',
    title: 'Luminous Evening Portrait',
    category: 'Glam',
    image: '/images/stock-glam-evening.jpg',
    aspect: 'aspect-[3/4]',
    spanClass: 'md:col-span-3',
    caption: 'Warm bronzed skin highlight paired with sheer gloss lips and lifted lashes.',
    credit: 'Benita Makeup Academy · Glam',
  },
  {
    id: 'look-party-rose',
    title: 'Rose-Taupe Soft Glam',
    category: 'Party',
    image: '/images/stock-hero-softglam.jpg',
    aspect: 'aspect-[3/4]',
    spanClass: 'md:col-span-4',
    caption: 'Feathered brows, rose-plum smoky wing, and soft matte-satin lip finish.',
    credit: 'Benita Makeup Academy · Party & Occasion',
  },
  {
    id: 'look-student-practice',
    title: 'Guided Blush & Skin Blending',
    category: 'Student Work',
    image: '/images/stock-artist-2.jpg',
    aspect: 'aspect-[4/3]',
    spanClass: 'md:col-span-8',
    caption: 'Practical studio session focusing on soft cream blush placement and seamless blending.',
    credit: 'Student Work · Placeholder Slot for Graduate Photos',
  },
  {
    id: 'look-kit-products',
    title: 'Curated Beauty Formulations',
    category: 'Editorial',
    image: '/images/stock-flatlay-1.jpg',
    aspect: 'aspect-[4/3]',
    spanClass: 'md:col-span-12 lg:col-span-6',
    caption: 'Neutral eyeshadow palettes, cream blushes, and sculpting powders on marble.',
    credit: 'Benita Makeup Academy · Kit & Products',
  },
]

export const EDUCATORS = [
  {
    id: 'lead-educator',
    name: '[Lead Educator Name — Placeholder]',
    role: 'Founder & Lead Makeup Educator',
    experience: '[Verified Industry & Teaching Experience — Placeholder]',
    specialization: 'Bridal Complexion, Editorial Texture & Skin Architecture',
    biography:
      '[Verified Educator Biography Placeholder — Update src/data/academyConfig.js with the founder’s verified background, fashion or bridal credits, and teaching journey at Benita Makeup Academy.]',
    image: '/images/stock-educator-1.jpg',
  },
  {
    id: 'senior-artist',
    name: '[Senior Faculty Name — Placeholder]',
    role: 'Senior Practical Mentor',
    experience: '[Verified Studio Experience — Placeholder]',
    specialization: 'Soft-Glam Artistry, Precision Eye Detail & Studio Technique',
    biography:
      '[Verified Educator Biography Placeholder — Update with faculty member’s verified specializations, studio experience, and hands-on mentorship style.]',
    image: '/images/stock-artist-2.jpg',
  },
]

export const STUDENT_SHOWCASE_SLOTS = [
  {
    id: 'student-slot-1',
    studentName: '[Alumni Name — Placeholder]',
    courseTaken: 'Bridal Makeup Track',
    achievement: '[Verified Graduate Achievement — Awaiting Academy Confirmation]',
    quote:
      '[Verified Student Testimonial Placeholder — Authentic student reflections and verified graduate milestones will be displayed here once provided by Benita Makeup Academy.]',
    image: '/images/stock-bridal-2.jpg',
  },
  {
    id: 'student-slot-2',
    studentName: '[Alumni Name — Placeholder]',
    courseTaken: 'Editorial & Glam Showcase',
    achievement: '[Verified Student Portfolio Highlight — Placeholder]',
    quote:
      '[Verified Student Journey Placeholder — Reserved editorial slot for verified alumni work and training highlights.]',
    image: '/images/stock-glam-evening.jpg',
  },
]

export const STUDIO_HIGHLIGHTS = [
  {
    id: 'kit-stations',
    label: '01 · Vanity & Kit Setup',
    title: 'Organized Studio Workstations',
    description:
      'Clean, thoughtfully arranged studio vanities stocked with organized brush stations, skin-prep serums, and daylight-accurate mirror visibility.',
    image: '/images/stock-studio-2.jpg',
  },
  {
    id: 'training',
    label: '02 · Practical Coaching',
    title: 'Close-Range Live Demonstrations',
    description:
      'Step-by-step demonstrations on live models paired with attentive guidance on brush posture, pressure control, and hygienic workflow.',
    image: '/images/stock-artist-2.jpg',
  },
  {
    id: 'tools',
    label: '03 · Tools & Brushes',
    title: 'Brush Discipline & Pro Formulations',
    description:
      'Master brush selection, creamy-to-powder layering, and sanitation protocols calibrated for real bridal and studio shoots.',
    image: '/images/stock-brushes-1.jpg',
  },
]
