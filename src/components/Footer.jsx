import { Mail, MapPin, Phone } from 'lucide-react'
import { brand, contactInfo, navLinks, socials } from '../data/site'

function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function PinterestIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 21c.5-4 1.5-7.5 3-10.5 1-2 2.5-2.5 4-2 1.5.5 2 2 1.5 3.5-.5 1.5-2 2-3.5 1.5" />
    </svg>
  )
}

function TikTokIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

const socialIconMap = {
  Instagram: InstagramIcon,
  Pinterest: PinterestIcon,
  YouTube: TikTokIcon,
}

const currentYear = new Date().getFullYear()

function Footer() {
  const year = currentYear

  return (
    <footer className="border-t border-line bg-surface">
      <div className="section-container py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.9fr_0.9fr] lg:gap-8">
          <div>
            <a
              href="#home"
              className="inline-flex flex-col leading-none"
              aria-label={`${brand.fullName} home`}
            >
              <span className="font-serif text-3xl font-semibold tracking-tight text-ink">
                {brand.name}
              </span>
              <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-body">
                Makeup Artistry
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-body">
              {brand.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = socialIconMap[social.platform] || InstagramIcon

                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors duration-200 hover:border-blush hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-body transition-colors duration-200 hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3 text-sm text-body">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blush-dark" aria-hidden="true" />
                <a
                  href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`}
                  className="transition-colors hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-body">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blush-dark" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="break-all transition-colors hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-body">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush-dark" aria-hidden="true" />
                <span>{contactInfo.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
              Studio Hours
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-body">
              {contactInfo.hours}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-body">
              By appointment for bridal muhurtham, sangeet & mehendi, reception,
              engagement, and party looks.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-body">
            © {year} {brand.fullName}. All rights reserved.
          </p>
          <p className="text-sm text-body">
            Crafted with care for every glow.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
