import { Clock } from 'lucide-react'
import { formatPrice } from '../data/site'

function ServiceCard({ service, onInquire }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="relative overflow-hidden">
        <img
          src={service.image}
          alt={`${service.name} makeup service`}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-72"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute left-4 top-4">
          <span className="inline-flex rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold tracking-wide text-ink backdrop-blur">
            {service.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold text-ink">
            {service.name}
          </h3>
          <p className="shrink-0 font-sans text-lg font-semibold text-blush-dark">
            {formatPrice(service.price)}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm text-body">
          <Clock className="h-4 w-4 text-blush-dark" aria-hidden="true" />
          <span>{service.duration}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-body">
          {service.description}
        </p>

        {service.tags && service.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Service features">
            {service.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-rose-muted px-3 py-1 text-xs font-medium text-body"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => onInquire(service)}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-blush-dark hover:bg-rose-muted hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:w-auto"
          >
            Book / Inquire
          </button>
        </div>
      </div>
    </article>
  )
}

export default ServiceCard
