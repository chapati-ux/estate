import React from 'react'
import { FiAward, FiHome, FiUsers, FiSmile } from 'react-icons/fi'

const STATS = [
  { icon: FiHome, value: '1,200+', label: 'Properties Sold' },
  { icon: FiUsers, value: '48', label: 'Expert Agents' },
  { icon: FiSmile, value: '3,500+', label: 'Happy Clients' },
  { icon: FiAward, value: '15', label: 'Years of Trust' },
]

const About = () => {
  return (
    <section id="about" className="bg-[#F7F5F0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image column */}
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop"
                alt="Estatehouse agent showing a property to clients"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Accent frame, offset behind the image */}
            <div className="absolute -bottom-5 -right-5 -z-10 hidden h-full w-full rounded-sm border-2 border-[#C9A45C] sm:block" />

            {/* Floating experience badge */}
            <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-sm bg-[#0F1B2B] px-6 py-4 shadow-xl sm:left-8">
              <span className="font-serif text-4xl text-[#C9A45C]">15</span>
              <span className="max-w-[7rem] text-xs font-medium leading-snug tracking-wide text-slate-200">
                Years guiding people home
              </span>
            </div>
          </div>

          {/* Text column */}
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
              About Us
            </span>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0F1B2B] sm:text-4xl lg:text-5xl">
              We don't just sell houses.
              <br />
              We find you home.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              For over fifteen years, Estatehouse has helped families and
              investors navigate one of life's biggest decisions. From
              downtown lofts to waterfront estates, our agents pair local
              market expertise with a genuinely personal approach — because a
              transaction ends, but where you live stays with you.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every listing on our site is vetted, every offer is negotiated
              with care, and every client leaves with more than a set of keys.
            </p>

            <a
              href="#properties"
              className="mt-8 inline-flex items-center rounded-sm bg-[#0F1B2B] px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#1a2a40]"
            >
              Explore Our Listings
            </a>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-4">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={label}>
                  <Icon className="mb-2 text-[#C9A45C]" size={22} />
                  <p className="font-serif text-2xl text-[#0F1B2B] sm:text-3xl">
                    {value}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-slate-500">
                    {label}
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

export default About