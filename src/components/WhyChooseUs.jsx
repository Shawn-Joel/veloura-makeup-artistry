import { Award, Clock, HeartHandshake, Quote, Sparkles, Star } from 'lucide-react'
import { highlights } from '../data/highlights'
import { testimonials } from '../data/testimonials'

const iconMap = {
  Sparkles,
  HeartHandshake,
  Clock,
  Award,
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-surface py-16 md:py-24">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-blush-dark">
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
            Why Choose Us
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
          </p>
          <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            More than makeup — a moment for you
          </h2>
          <p className="mt-5 text-base leading-relaxed text-body">
            We combine premium products, thoughtful artistry, and a calm
            experience so you leave feeling confident and camera-ready.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 md:gap-8">
          {highlights.map((highlight) => {
            const Icon = iconMap[highlight.icon] || Sparkles

            return (
              <article
                key={highlight.id}
                className="rounded-2xl border border-line bg-cream/60 p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {highlight.description}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blush-dark">
                Client Love
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Trusted for life’s beautiful moments
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-body">
              Real words from clients who trusted Veloura for their special days.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3 md:gap-8">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="flex h-full flex-col rounded-2xl border border-line bg-cream/60 p-6 shadow-sm"
              >
                <Quote className="h-7 w-7 text-blush/70" aria-hidden="true" />

                <div
                  className="mt-4 flex items-center gap-1 text-blush-dark"
                  aria-label={`Rated ${testimonial.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={`${testimonial.id}-star-${index}`}
                      className={`h-4 w-4 ${
                        index < testimonial.rating
                          ? 'fill-current'
                          : 'fill-transparent text-line'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-body">
                  “{testimonial.quote}”
                </blockquote>

                <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  {testimonial.avatar ? (
                    <img
                      src={testimonial.avatar}
                      alt={`${testimonial.name} avatar`}
                      className="h-11 w-11 rounded-full border border-line object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-muted text-sm font-semibold text-blush-dark">
                      {getInitials(testimonial.name)}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-body">
                      {testimonial.role}
                      {testimonial.location ? ` · ${testimonial.location}` : ''}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
