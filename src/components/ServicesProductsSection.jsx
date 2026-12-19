import { useState } from 'react'
import { productCategories, products } from '../data/products'
import { serviceCategories, services } from '../data/services'
import ProductCard from './ProductCard'
import ServiceCard from './ServiceCard'

const tabs = [
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Shop Products' },
]

function ServicesProductsSection({ onAddToCart, onInquire }) {
  const [activeTab, setActiveTab] = useState('services')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories =
    activeTab === 'services' ? serviceCategories : productCategories

  const items = activeTab === 'services' ? services : products

  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory)

  function handleTabChange(tabId) {
    setActiveTab(tabId)
    setActiveCategory('All')
  }

  return (
    <section id="services" className="bg-cream py-16 md:py-24">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-blush-dark">
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
            Services & Shop
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
          </p>
          <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Curated artistry, made for you
          </h2>
          <p className="mt-5 text-base leading-relaxed text-body">
            Book a personalised makeup service or shop our hand-picked beauty
            essentials — all in one place.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <div
            className="inline-flex rounded-full border border-line bg-surface p-1 shadow-sm"
            role="tablist"
            aria-label="Services and products"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${tab.id}-panel`}
                  id={`${tab.id}-tab`}
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:px-7 ${
                    isActive
                      ? 'bg-blush-dark text-white'
                      : 'text-body hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`min-h-10 rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
              activeCategory === 'All'
                ? 'border-blush-dark bg-blush-dark text-white'
                : 'border-line bg-surface text-body hover:border-blush hover:text-ink'
            }`}
            aria-pressed={activeCategory === 'All'}
          >
            All
          </button>
          {categories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                  isActive
                    ? 'border-blush-dark bg-blush-dark text-white'
                    : 'border-line bg-surface text-body hover:border-blush hover:text-ink'
                }`}
                aria-pressed={isActive}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div
          id={`${activeTab}-panel`}
          role="tabpanel"
          aria-labelledby={`${activeTab}-tab`}
          className="mt-12"
        >
          {visibleItems.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 md:gap-8">
              {activeTab === 'services'
                ? visibleItems.map((service) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      onInquire={onInquire}
                    />
                  ))
                : visibleItems.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={onAddToCart}
                    />
                  ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-surface/70 px-6 py-12 text-center">
              <p className="font-serif text-2xl font-semibold text-ink">
                No items in this category yet
              </p>
              <p className="mt-2 text-sm text-body">
                Please check back soon or explore another category.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ServicesProductsSection
