import { useState } from 'react'
import AboutSection from './components/AboutSection'
import CartDrawer from './components/CartDrawer'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ServicesProductsSection from './components/ServicesProductsSection'
import WhyChooseUs from './components/WhyChooseUs'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  function handleOpenCart() {
    setIsCartOpen(true)
  }

  function handleCloseCart() {
    setIsCartOpen(false)
  }

  function handleAddToCart(product) {
    if (!product || product.inStock === false) {
      return
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          category: product.category,
          image: product.image,
          quantity: 1,
        },
      ]
    })

    setIsCartOpen(true)
  }

  function handleIncreaseQuantity(productId) {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    )
  }

  function handleDecreaseQuantity(productId) {
    setCartItems((currentItems) => {
      const targetItem = currentItems.find((item) => item.id === productId)

      if (!targetItem) {
        return currentItems
      }

      if (targetItem.quantity <= 1) {
        return currentItems.filter((item) => item.id !== productId)
      }

      return currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
      )
    })
  }

  function handleRemoveFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  function handleServiceInquire() {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    window.location.hash = '#contact'
  }

  return (
    <div className="min-h-screen bg-cream text-body">
      <Navbar cartCount={cartCount} onOpenCart={handleOpenCart} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesProductsSection
          onAddToCart={handleAddToCart}
          onInquire={handleServiceInquire}
        />
        <WhyChooseUs />
        <ContactForm />
      </main>
      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        subtotal={cartSubtotal}
        onClose={handleCloseCart}
        onIncrease={handleIncreaseQuantity}
        onDecrease={handleDecreaseQuantity}
        onRemove={handleRemoveFromCart}
      />
    </div>
  )
}

export default App
