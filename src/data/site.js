export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services & Shop', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
]

export const brand = {
  name: 'Melouz',
  fullName: 'Melouz Makeup Artistry',
  tagline: 'Artistry that feels like you.',
  description:
    'Professional makeup artistry and curated beauty essentials for every unforgettable moment.',
}

export const contactInfo = {
  phone: '+1 (555) 234-8176',
  email: 'hello@melouzartistry.com',
  address: '128 Rosewood Avenue, Suite 4, Los Angeles, CA',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM',
}

export const socials = [
  { platform: 'Instagram', href: 'https://instagram.com/', label: 'Instagram' },
  { platform: 'Pinterest', href: 'https://pinterest.com/', label: 'Pinterest' },
  { platform: 'TikTok', href: 'https://tiktok.com/', label: 'TikTok' },
]

export function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}
