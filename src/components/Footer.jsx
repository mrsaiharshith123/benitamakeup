import { ExternalLink, MessageCircle } from 'lucide-react'
import { ACADEMY_INFO, NAV_ITEMS, buildWhatsAppUrl } from '../data/academyConfig'

const CURRENT_YEAR = new Date().getFullYear()

function InstagramMark({ className = 'h-3.5 w-3.5' }) {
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

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#F7F6F2]/12 bg-[#141217] pt-14 pb-24 text-[#F7F6F2] sm:pt-16 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-[#F7F6F2]/12 pb-12 sm:gap-12 sm:pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-[#F7F6F2]/20 bg-[#F7F6F2] sm:h-14 sm:w-14">
                <img
                  src={ACADEMY_INFO.logo}
                  alt={`${ACADEMY_INFO.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-serif text-xl font-normal tracking-wide text-[#F7F6F2] sm:text-2xl">
                  {ACADEMY_INFO.name}
                </h2>
                <p className="font-serif text-sm italic text-[#C58E9B] sm:text-base">
                  {ACADEMY_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#F7F6F2]/70">
              Contemporary makeup artistry education spanning bridal,
              editorial, professional mastery, and personal grooming.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C58E9B]">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:block sm:space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="inline-block py-1 text-xs tracking-[0.14em] uppercase text-[#F7F6F2]/80 transition-colors hover:text-[#C58E9B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C58E9B]">
              Studio & Connect
            </p>
            <div className="mt-4 space-y-2.5 text-xs text-[#F7F6F2]/75">
              <p>{ACADEMY_INFO.contact.addressLabel}</p>
              <p>{ACADEMY_INFO.contact.phoneLabel}</p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={ACADEMY_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#F7F6F2]/20 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#C58E9B] hover:bg-[#C58E9B] hover:text-[#25232A]"
                >
                  <InstagramMark className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={buildWhatsAppUrl('', false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#F7F6F2]/20 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#C58E9B] hover:bg-[#C58E9B] hover:text-[#25232A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={ACADEMY_INFO.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#F7F6F2]/20 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F7F6F2] transition-colors hover:border-[#C58E9B] hover:bg-[#C58E9B] hover:text-[#25232A]"
                >
                  Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 text-[11px] tracking-[0.14em] uppercase text-[#B9B0C9]/80 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {ACADEMY_INFO.name}. All Rights Reserved.
          </p>
          <p>{ACADEMY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
