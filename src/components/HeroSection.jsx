import { ArrowRight, Star } from 'lucide-react'
import { brand } from '../data/site'
import { stats } from '../data/highlights'

const trustPoints = ['Bridal & muhurtham', 'Humidity-proof glam', 'Personalised artistry']

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-rose-muted/70 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-blush/20 blur-3xl" aria-hidden="true" />

      <div className="section-container relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-blush-dark">
              <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
              {brand.fullName}
            </p>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Bridal beauty that
              <span className="block italic text-blush-dark">feels like you.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              From radiant muhurtham looks to sangeet and reception glam, Veloura
              creates long-wear, photo-ready makeup tailored to your skin tone,
              your traditions, and your once-in-a-lifetime moments.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blush-dark px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a86a62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Book a Session
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/20 bg-transparent px-7 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-blush-dark hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Shop the Collection
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-1 text-blush-dark" aria-label="Rated 5 out of 5 by clients">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-body">
                Loved by <span className="font-semibold text-ink">350+ happy brides</span>
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Highlights">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-body">
                  <span className="h-1.5 w-1.5 rounded-full bg-blush-dark" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] border border-line/70 bg-rose-muted/40" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-sm">
              <img
                src="https://images.pexels.com/photos/1456613/pexels-photo-1456613.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Indian bride in traditional attire with elegant bridal makeup"
                className="h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[620px]"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2b2422]/55 via-[#2b2422]/10 to-transparent p-6 sm:p-8">
                <p className="font-serif text-2xl text-white sm:text-3xl">
                  Your glow, your muhurtham.
                </p>
                <p className="mt-2 text-sm text-white/85">
                  Bridal makeup artistry for every Indian celebration.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-line bg-surface/95 px-5 py-4 shadow-sm backdrop-blur sm:block lg:-left-6">
              <p className="font-serif text-2xl font-semibold text-ink">{stats[0].value}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-body">
                {stats[0].label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
