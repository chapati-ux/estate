import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FiArrowLeft, FiMapPin, FiHome, FiDroplet, FiMaximize, FiPhone } from 'react-icons/fi'
import { getPropertyById } from './Properties'
import { useEffect } from 'react'
const PropertyDetail = () => {

   useEffect(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }, []);

  const { id } = useParams()
  const navigate = useNavigate()
  const property = getPropertyById(id)

  // Guard: unknown or removed listing
  if (!property) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center">
        <h1 className="font-serif text-3xl text-[#0F1B2B]">
          We couldn't find that listing
        </h1>
        <p className="mt-3 text-slate-600">
          It may have sold or the link may be out of date.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#0F1B2B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1a2a40]"
        >
          <FiArrowLeft /> Back to Home
        </Link>
      </section>
    )
  }

  const specs = [
    { icon: FiHome, label: `${property.beds} Bed` },
    { icon: FiDroplet, label: `${property.baths} Bath` },
    { icon: FiMaximize, label: `${property.sqft} sqft` },
  ]

  return (
    <article className="min-h-screen bg-[#F7F5F0] pb-24 pt-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Back link */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F1B2B]"
        >
          <FiArrowLeft /> Back
        </button>

        {/* Header */}
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
          {property.eyebrow}
        </span>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="font-serif text-3xl leading-tight text-[#0F1B2B] sm:text-5xl">
            {property.title}
          </h1>
          <p className="font-serif text-2xl text-[#0F1B2B] sm:text-3xl">
            {property.price}
          </p>
        </div>
        <p className="mt-2 flex items-center gap-2 text-slate-500">
          <FiMapPin className="text-[#C9A45C]" /> {property.location}
        </p>

        {/* Hero image */}
        <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-sm">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Specs bar */}
        <div className="mt-8 grid grid-cols-3 divide-x divide-slate-200 rounded-sm border border-slate-200 bg-white">
          {specs.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 px-4 py-6 text-center"
            >
              <Icon size={20} className="text-[#C9A45C]" />
              <span className="text-sm font-medium text-[#0F1B2B]">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Description + gallery */}
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-[#0F1B2B]">
              About this home
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {property.description}
            </p>

            <h3 className="mt-10 font-serif text-xl text-[#0F1B2B]">
              Gallery
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {property.gallery.map((src, i) => (
                <div
                  key={src}
                  className="aspect-square overflow-hidden rounded-sm"
                >
                  <img
                    src={src}
                    alt={`${property.title} view ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contact card */}
          <aside className="h-fit rounded-sm bg-[#0F1B2B] p-8">
            <h3 className="font-serif text-xl text-white">
              Interested in this property?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Schedule a private tour or ask our team a question — we
              typically respond within a few hours.
            </p>
            <Link
              to="/contact"
              className="mt-6 block w-full rounded-sm border border-[#C9A45C] px-5 py-3 text-center text-sm font-medium text-[#C9A45C] transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B]"
            >
              Request a Viewing
            </Link>
            <a
              href="tel:+9372830421"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-5 py-3 text-center text-sm font-medium text-[#0F1B2B] transition-colors hover:bg-[#dab873]"
            >
              <FiPhone size={16} />
              Call Now
            </a>
          </aside>
        </div>
      </div>
    </article>
  )
}

export default PropertyDetail