export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services & Shop', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
]

export const brand = {
  name: 'Veloura',
  fullName: 'Veloura Makeup Artistry',
  tagline: 'Timeless bridal beauty, crafted for your big day.',
  description:
    'Chennai-based bridal and editorial makeup artistry, with curated beauty essentials for Indian skin tones and long-wear celebrations.',
}

export const contactInfo = {
  phone: '+91 98765 43210',
  email: 'hello@velouraartistry.in',
  address: '12, 2nd Floor, Khader Nawaz Khan Road, Nungambakkam, Chennai, Tamil Nadu 600006',
  hours: 'Tue – Sun: 10:00 AM – 7:00 PM (By appointment)',
}

export const socials = [
  { platform: 'Instagram', href: 'https://instagram.com/', label: 'Instagram' },
  { platform: 'Pinterest', href: 'https://www.pinterest.com/', label: 'Pinterest' },
  { platform: 'TikTok', href: 'https://www.youtube.com/', label: 'TikTok' },
]

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
