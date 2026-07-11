import React from 'react'
import {
  FiShield,
  FiUsers,
  FiTrendingUp,
  FiClock,
  FiDollarSign,
  FiHeart,
} from 'react-icons/fi'

const FEATURES = [
  {
    icon: FiShield,
    title: 'Verified Listings',
    description:
      'Every property is inspected and vetted before it goes live, so what you see is exactly what you get.',
  },
  {
    icon: FiUsers,
    title: 'Expert Agents',
    description:
      'Our agents average over a decade of local market experience, guiding you through every step of the process.',
  },
  {
    icon: FiTrendingUp,
    title: 'Market Insight',
    description:
      'Real-time pricing data and neighborhood trends help you make confident, well-informed decisions.',
  },
  {
    icon: FiDollarSign,
    title: 'Transparent Pricing',
    description:
      'No hidden fees, no surprise commissions — just clear, upfront numbers from the first conversation.',
  },
  {
    icon: FiClock,
    title: 'Always Available',
    description:
      'Questions don\u2019t wait for business hours, and neither do we. Reach your agent by call, text, or WhatsApp.',
  },
  {
    icon: FiHeart,
    title: 'Client-First Service',
    description:
      'We measure success by long-term relationships, not closed deals — most of our clients come back, or send someone who will.',
  },
]

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0F1B2B] sm:text-4xl lg:text-5xl">
            The Estatehouse Difference
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            We built our business on doing the basics better than anyone
            else — honest guidance, real expertise, and service that doesn't
            end at closing.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="group text-center sm:text-left">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0F1B2B] text-[#C9A45C] transition-colors duration-300 group-hover:bg-[#C9A45C] group-hover:text-[#0F1B2B]">
                <Icon size={24} />
              </span>
              <h3 className="mt-5 font-serif text-xl text-[#0F1B2B]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs