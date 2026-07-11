import React, { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { PROPERTIES } from './Properties'

const AUTOPLAY_MS = 4000

const Hero = () => {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timeoutRef = useRef(null)
  const navigate = useNavigate()

  const goTo = useCallback((index) => {
    setCurrent((index + PROPERTIES.length) % PROPERTIES.length)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    if (isPaused) return undefined
    timeoutRef.current = setTimeout(next, AUTOPLAY_MS)
    return () => clearTimeout(timeoutRef.current)
  }, [current, isPaused, next])

  const handleViewListing = (id) => {
    navigate(`/listing/${id}`)
  }

  return (
    <section
      className="relative h-screen w-full overflow-hidden bg-[#0F1B2B]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured properties"
    >
      {/* Slides */}
      {PROPERTIES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          aria-hidden={index !== current}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
            draggable={false}
          />
          {/* Gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2B]/90 via-[#0F1B2B]/30 to-[#0F1B2B]/60" />

          {/* Slide content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span
              className={`mb-4 text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-[#C9A45C] transition-all duration-700 delay-200 ${
                index === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {slide.eyebrow}
            </span>
            <h1
              className={`max-w-4xl font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl transition-all duration-700 delay-300 ${
                index === current ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              {slide.title}
            </h1>
            <p
              className={`mt-5 text-base tracking-wide text-slate-200 sm:text-lg transition-all duration-700 delay-500 ${
                index === current ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              {slide.subtitle}
            </p>
            <button
              type="button"
              onClick={() => handleViewListing(slide.id)}
              className={`mt-8 inline-flex items-center rounded-sm border border-[#C9A45C] bg-transparent px-7 py-3 text-sm font-medium tracking-wide text-[#C9A45C] transition-all delay-700 duration-700 hover:bg-[#C9A45C] hover:text-[#0F1B2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                index === current ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              View Listing
            </button>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="group absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] sm:left-6 sm:p-3"
      >
        <FiChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="group absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] sm:right-6 sm:p-3"
      >
        <FiChevronRight size={24} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-10">
        {PROPERTIES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
            className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
              index === current ? 'w-8 bg-[#C9A45C]' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Autoplay progress bar */}
      <div className="absolute bottom-0 left-0 z-20 h-0.5 w-full bg-white/10">
        <div
          key={current + String(isPaused)}
          className="h-full bg-[#C9A45C]"
          style={{
            animation: isPaused ? 'none' : `hero-progress ${AUTOPLAY_MS}ms linear forwards`,
          }}
        />
      </div>

      <style>{`
        @keyframes hero-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  )
}

export default Hero