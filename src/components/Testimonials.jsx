import React from 'react'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const TESTIMONIALS = [
  {
    name: 'Priya Nair',
    role: 'Bought a downtown loft',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    quote:
      'Estatehouse made a stressful process feel effortless. Our agent understood exactly what we wanted and found it within two weeks — we closed a month ahead of schedule.',
    rating: 5,
  },
  {
    name: 'Daniel Okafor',
    role: 'Sold a family home',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    quote:
      'From staging advice to negotiating the final offer, the team was sharp and honest at every step. We sold above asking in eleven days.',
    rating: 5,
  },
  {
    name: 'Meera Kapoor',
    role: 'Purchased a waterfront property',
    avatar:
      'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=200&auto=format&fit=crop',
    quote:
      "I've bought two properties through Estatehouse now, and both times their local market knowledge saved us from overpaying. Genuinely trustworthy people.",
    rating: 5,
  },
]

const Stars = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        size={14}
        className={i < count ? 'text-[#C9A45C]' : 'text-slate-200'}
      />
    ))}
  </div>
)

const Testimonials = () => {
  return (
    <section className="bg-[#F7F5F0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
            Client Stories
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0F1B2B] sm:text-4xl lg:text-5xl">
            Trusted by Buyers and Sellers Alike
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Real experiences from people who found — or sold — their home with
            us.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative flex flex-col rounded-sm border border-slate-200 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <FaQuoteLeft className="mb-4 text-2xl text-[#C9A45C]/30" />

              <blockquote className="flex-1 text-base leading-relaxed text-slate-600">
                "{t.quote}"
              </blockquote>

              <Stars count={t.rating} />

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-serif text-base text-[#0F1B2B]">
                    {t.name}
                  </p>
                  <p className="text-xs tracking-wide text-slate-500">
                    {t.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials