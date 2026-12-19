import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { contactInfo } from '../data/site'
import { serviceCategories } from '../data/services'

const inquiryOptions = [
  ...serviceCategories,
  'General Inquiry',
  'Product Question',
]

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(data) {
  const errors = {}

  const name = data.name.trim()
  const email = data.email.trim()
  const message = data.message.trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. you@example.com).'
  }

  if (!message) {
    errors.message = 'Please enter your message or inquiry.'
  }

  return errors
}

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((current) => {
        const nextErrors = { ...current }
        delete nextErrors[name]
        return nextErrors
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false)
      return
    }

    // Client-side demo only: no backend call.
    setIsSubmitted(true)
    setFormData(initialFormData)
  }

  function handleSendAnother() {
    setIsSubmitted(false)
    setErrors({})
    setFormData(initialFormData)
  }

  return (
    <section id="contact" className="bg-cream py-16 md:py-24">
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-blush-dark">
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
            Contact Us
            <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
          </p>
          <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Let’s create your perfect look
          </h2>
          <p className="mt-5 text-base leading-relaxed text-body">
            Ready to book a session or have a question? Send us a message and
            we’ll get back to you soon.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blush-dark">
              Get in touch
            </p>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              We’d love to hear from you
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-body">
              Whether it’s your muhurtham, sangeet, reception, or a special
              family celebration — we’re here to make you feel your most radiant.
            </p>

            <dl className="mt-8 space-y-5">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">Phone</dt>
                  <dd className="mt-1 text-sm text-body">
                    <a
                      href={`tel:${contactInfo.phone.replace(/[^\d+]/g, '')}`}
                      className="transition-colors hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {contactInfo.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">Email</dt>
                  <dd className="mt-1 text-sm text-body">
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="break-all transition-colors hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {contactInfo.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">Studio</dt>
                  <dd className="mt-1 text-sm text-body">{contactInfo.address}</dd>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink">Hours</dt>
                  <dd className="mt-1 text-sm text-body">{contactInfo.hours}</dd>
                </div>
              </div>
            </dl>

            <p className="mt-8 rounded-xl border border-line bg-cream/70 px-4 py-3 text-sm leading-relaxed text-body">
              <span className="font-semibold text-ink">Tip:</span> For bridal
              bookings, include your muhurtham/reception date, venue, and the
              look you have in mind.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
            {isSubmitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-muted text-success">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-blush-dark">
                  Message received
                </p>
                <h3 className="mt-3 font-serif text-3xl font-semibold text-ink">
                  Thank you for reaching out
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-body">
                  Your inquiry has been noted. This is a demo confirmation (no
                  backend), but in a live site we’d respond within 24–48 hours.
                </p>
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-ink/15 px-6 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-blush-dark hover:bg-rose-muted hover:text-blush-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-ink">
                      Full name <span className="text-error">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={`mt-2 min-h-12 w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-body/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                        errors.name ? 'border-error' : 'border-line'
                      }`}
                      placeholder="Your full name"
                      required
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-2 text-sm text-error" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-ink">
                      Email address <span className="text-error">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`mt-2 min-h-12 w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-body/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                        errors.email ? 'border-error' : 'border-line'
                      }`}
                      placeholder="you@example.com"
                      required
                    />
                    {errors.email ? (
                      <p id="email-error" className="mt-2 text-sm text-error" role="alert">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-ink">
                      Phone number <span className="text-body/60">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2 min-h-12 w-full rounded-xl border border-line bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-body/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-ink">
                      Service / subject <span className="text-body/60">(optional)</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="mt-2 min-h-12 w-full rounded-xl border border-line bg-cream/40 px-4 py-3 text-sm text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      <option value="">Select an option</option>
                      {inquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="block text-sm font-medium text-ink">
                    Message / inquiry <span className="text-error">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-body/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                      errors.message ? 'border-error' : 'border-line'
                    }`}
                    placeholder="Tell us about your event (muhurtham, sangeet, reception), date, venue, and the look you have in mind..."
                    required
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-2 text-sm text-error" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <p className="mt-5 text-xs leading-relaxed text-body">
                  <span className="text-error">*</span> Required fields. This form is a demo and does not send data to a server.
                </p>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blush-dark px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#a86a62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-dark focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:w-auto"
                >
                  Send Message
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
