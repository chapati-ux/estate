import React from 'react'
import { Link } from 'react-router-dom'
import { FiMapPin, FiHome, FiDroplet, FiMaximize, FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import { PROPERTIES } from './Properties'

const DISPLAY_COUNT = 3

const PropertyListings = () => {
  const featuredProperties = PROPERTIES.slice(0, DISPLAY_COUNT)

  return (
    <section id="properties" className="bg-[#0F1B2B] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
            Our Listings
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
            Properties Worth Exploring
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A curated selection of homes currently available — from downtown
            lofts to countryside estates. Tap any listing for the full story.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <Link
              key={property.id}
              to={`/listing/${property.id}`}
              className="group flex flex-col overflow-hidden rounded-sm bg-[#16233a] transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Eyebrow badge */}
                <span className="absolute left-4 top-4 rounded-sm bg-[#0F1B2B]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A45C] backdrop-blur-sm">
                  {property.eyebrow}
                </span>

                {/* Price badge */}
                <span className="absolute bottom-4 right-4 rounded-sm bg-[#C9A45C] px-3 py-1 font-serif text-sm text-[#0F1B2B]">
                  {property.price}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl text-white transition-colors group-hover:text-[#C9A45C]">
                  {property.title}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
                  <FiMapPin className="text-[#C9A45C]" size={14} />
                  {property.location}
                </p>

                {/* Specs */}
                <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <FiHome className="text-[#C9A45C]" size={14} />
                    {property.beds} Bed
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiDroplet className="text-[#C9A45C]" size={14} />
                    {property.baths} Bath
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiMaximize className="text-[#C9A45C]" size={14} />
                    {property.sqft} sqft
                  </span>
                </div>

                {/* View details */}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C9A45C]">
                  View Details
                  <FiArrowUpRight
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    size={16}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View more */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/properties"
            className="group inline-flex items-center gap-2 rounded-sm border border-[#C9A45C] px-7 py-3 text-sm font-medium tracking-wide text-[#C9A45C] transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B]"
          >
            View More Properties
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PropertyListings