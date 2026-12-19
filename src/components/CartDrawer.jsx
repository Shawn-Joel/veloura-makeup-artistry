import { useEffect } from 'react'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice } from '../data/site'

function CartDrawer({
  isOpen,
  items,
  subtotal,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[70]" aria-hidden={!isOpen}>
      <button
        type="button"
        className="absolute inset-0 bg-ink/35"
        aria-label="Close shopping bag"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="absolute inset-y-0 right-0 flex w-full max-w-[28rem] flex-col border-l border-line bg-cream shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Your Bag
              </h2>
              <p className="text-sm text-body">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-blush hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface/70 px-6 py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-body">
                Discover our curated beauty essentials and add your favourites to the bag.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-blush-dark px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a86a62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 border-b border-line pb-5 last:border-b-0 last:pb-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 shrink-0 rounded-xl border border-line object-cover sm:h-28 sm:w-28"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-blush-dark">
                          {item.category}
                        </p>
                        <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-ink">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-body transition-colors duration-200 hover:bg-rose-muted hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-1 text-sm text-body">
                      {formatPrice(item.price)}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-line bg-surface">
                        <button
                          type="button"
                          onClick={() => onDecrease(item.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-rose-muted hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrease(item.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-rose-muted hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-ink">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line bg-surface px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-body">Subtotal</span>
            <span className="font-serif text-2xl font-semibold text-ink">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-body">
            Shipping and taxes calculated at checkout. This is a demo storefront.
          </p>
          <button
            type="button"
            disabled={items.length === 0}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-blush-dark px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a86a62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:bg-line disabled:text-body/60"
          >
            Proceed to Inquiry
          </button>
        </div>
      </aside>
    </div>
  )
}

export default CartDrawer
