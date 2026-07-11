import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

// Lightweight inline icons (no external icon library required)
const IconMenu = (props) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
)

const IconClose = (props) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
    <line x1="5" y1="5" x2="19" y2="19" />
    <line x1="19" y1="5" x2="5" y2="19" />
  </svg>
)

const IconHome = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H9v-5h6v5h2.5a1 1 0 0 0 1-1v-9" />
  </svg>
)

const IconBuilding = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <line x1="8" y1="7" x2="8" y2="7.01" />
    <line x1="12" y1="7" x2="12" y2="7.01" />
    <line x1="16" y1="7" x2="16" y2="7.01" />
    <line x1="8" y1="11" x2="8" y2="11.01" />
    <line x1="12" y1="11" x2="12" y2="11.01" />
    <line x1="16" y1="11" x2="16" y2="11.01" />
    <path d="M10 21v-4h4v4" />
  </svg>
)

const IconUsers = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const IconPhone = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

// Each link is either a real route ("path") or a section on the home page
// that should be scrolled into view ("sectionId").
const NAV_LINKS = [
  { label: 'Home', path: '/', icon: IconHome },
  { label: 'Properties', path: '/properties', icon: IconBuilding },
  { label: 'About Us', sectionId: 'about', icon: IconUsers },
  { label: 'Contact Us', path: '/contact', icon: IconPhone },
]

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scrolls to a section on the home page. If we're on another route
  // (e.g. a listing detail page), navigate home first, then scroll
  // once that page has rendered.
  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLinkClick = (link) => {
    setIsOpen(false)
    if (link.sectionId) scrollToSection(link.sectionId)
  }

  const isActive = (link) => {
    if (link.path) return location.pathname === link.path
    return false
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F1B2B]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-[#0F1B2B]'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#C9A45C]/60 text-[#C9A45C] font-serif text-lg tracking-tight transition-colors group-hover:border-[#C9A45C]">
            E
          </span>
          <span className="font-serif text-xl tracking-wide text-white">
            Estate<span className="text-[#C9A45C]">house</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex lg:items-center lg:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              {link.path ? (
                <Link
                  to={link.path}
                  className={`relative text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-[#C9A45C] after:transition-all after:duration-300 hover:after:w-full ${
                    isActive(link)
                      ? 'text-white after:w-full'
                      : 'text-slate-300 hover:text-white after:w-0'
                  }`}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection(link.sectionId)}
                  className="relative text-sm font-medium tracking-wide text-slate-300 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#C9A45C] after:transition-all after:duration-300 hover:text-white hover:after:w-full"
                >
                  {link.label}
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center rounded-sm border border-[#C9A45C] bg-transparent px-5 py-2 text-sm font-medium text-[#C9A45C] transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B]"
        >
          Book a Viewing
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center rounded-sm p-2 text-slate-200 hover:text-[#C9A45C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] lg:hidden"
        >
          {isOpen ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="space-y-1 border-t border-white/10 bg-[#0F1B2B] px-6 py-4">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon
            return (
              <li key={link.label}>
                {link.path ? (
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 rounded-sm px-3 py-3 text-base font-medium transition-colors hover:bg-white/5 hover:text-[#C9A45C] ${
                      isActive(link) ? 'text-[#C9A45C]' : 'text-slate-200'
                    }`}
                  >
                    <Icon className="text-[#C9A45C]" />
                    {link.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link)}
                    className="flex w-full items-center gap-3 rounded-sm px-3 py-3 text-left text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-[#C9A45C]"
                  >
                    <Icon className="text-[#C9A45C]" />
                    {link.label}
                  </button>
                )}
              </li>
            )
          })}
          <li className="pt-2">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full rounded-sm border border-[#C9A45C] px-4 py-3 text-center text-sm font-medium text-[#C9A45C] transition-colors hover:bg-[#C9A45C] hover:text-[#0F1B2B]"
            >
              Book a Viewing
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Nav