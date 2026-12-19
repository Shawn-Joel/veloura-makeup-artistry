import { Heart, Sparkles } from 'lucide-react'
import { brand } from '../data/site'
import { stats } from '../data/highlights'

const values = [
  {
    title: 'Artistry for your tradition',
    description:
      'Every look is crafted to complement your saree or lehenga, jewellery, and the rituals that make your day special.',
  },
  {
    title: 'Calm, pampering experience',
    description:
      'From trial to the final touch, we create a relaxed, luxe space so you feel confident and cared for on your big day.',
  },
]

function AboutSection() {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div
              className="absolute -top-4 -left-4 h-full w-full rounded-[2rem] border border-blush/30 bg-rose-muted/40"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line">
              <img
                src="https://images.pexels.com/photos/1926620/pexels-photo-1926620.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Indian woman in traditional attire with elegant makeup"
                className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[560px]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl border border-line bg-cream/95 px-5 py-4 shadow-sm backdrop-blur sm:right-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-none text-ink">
                    Veloura
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-body">
                    Makeup Artistry
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-blush-dark">
              <span className="h-px w-8 bg-blush-dark" aria-hidden="true" />
              About Us
            </p>

            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Beauty that celebrates
              <span className="block italic text-blush-dark">the real you.</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-body">
              {brand.fullName} is a Chennai-based bridal makeup studio built on
              one belief: the best makeup feels like you — just more radiant. We
              specialise in timeless Indian bridal looks, from muhurtham and
              sangeet to reception glam, for every skin tone and tradition.
            </p>
            <p className="mt-4 text-base leading-relaxed text-body">
              With a personalised approach and a curated kit chosen for Indian
              skin tones and humid weather, we create flawless, long-wear
              finishes that look beautiful in person and on camera. Your
              comfort, confidence, and bridal glow are always at the heart of
              our work.
            </p>

            <div className="mt-8 space-y-5">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-muted text-blush-dark">
                    <Heart className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-body sm:text-sm sm:tracking-[0.12em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
