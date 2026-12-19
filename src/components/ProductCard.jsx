import { ShoppingBag, Star } from 'lucide-react'
import { formatPrice } from '../data/site'

function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="relative overflow-hidden bg-rose-muted/30">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-80"
          loading="lazy"
          decoding="async"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 inline-flex rounded-full bg-ink px-3 py-1 text-xs font-semibold tracking-wide text-white">
            {product.badge}
          </span>
        ) : null}
        {!product.inStock ? (
          <span className="absolute right-4 top-4 inline-flex rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-body backdrop-blur">
            Out of stock
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blush-dark">
          {product.category}
        </p>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
            {product.name}
          </h3>
          <div className="shrink-0 text-right">
            <p className="text-lg font-semibold text-ink">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice ? (
              <p className="text-sm text-body/70 line-through">
                {formatPrice(product.originalPrice)}
              </p>
            ) : null}
          </div>
        </div>

        {typeof product.rating === 'number' ? (
          <div className="mt-2 flex items-center gap-1.5 text-sm text-body">
            <Star className="h-4 w-4 fill-blush-dark text-blush-dark" aria-hidden="true" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        ) : null}

        <p className="mt-3 text-sm leading-relaxed text-body">
          {product.description}
        </p>

        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-blush-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a86a62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:bg-line disabled:text-body/60"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {product.inStock ? 'Add to Bag' : 'Unavailable'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
