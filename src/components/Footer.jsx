import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiLinkedin,
} from 'react-icons/fi'

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Properties', sectionId: 'properties' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Contact Us', sectionId: 'contact' },
]

const RESOURCE_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'FAQs', href: '#' },
  { label: 'Careers', href: '#' },
]

const SOCIALS = [
  { icon: FiFacebook, label: 'Facebook', href: '#' },
  { icon: FiInstagram, label: 'Instagram', href: '#' },
  { icon: FiTwitter, label: 'Twitter / X', href: '#' },
  { icon: FiLinkedin, label: 'LinkedIn', href: '#' },
]

const Footer = () => {
  const navigate = useNavigate()
  const location = useLocation()

  // Same smart-scroll logic used in Nav: scroll directly if already on
  // the home page, otherwise navigate home first, then scroll.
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

  return (
    <footer className="bg-[#0A1420] pt-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#C9A45C]/60 font-serif text-lg tracking-tight text-[#C9A45C]">
                E
              </span>
              <span className="font-serif text-xl tracking-wide text-white">
                Estate<span className="text-[#C9A45C]">house</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Helping families and investors find properties worth calling
              home, one relationship at a time.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  {link.path ? (
                    <Link
                      to={link.path}
                      className="transition-colors hover:text-[#C9A45C]"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.sectionId)}
                      className="transition-colors hover:text-[#C9A45C]"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-serif text-base text-white">Resources</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {RESOURCE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="transition-colors hover:text-[#C9A45C]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-base text-white">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="tel:+9372830421"
                  className="flex items-center gap-2 transition-colors hover:text-[#C9A45C]"
                >
                  <FiPhone size={14} className="text-[#C9A45C]" />
                  +1 (555) 234-7890
                </a>
              </li>
              <li>
                <a
                  href="mailto:jpujari575@gmail.com"
                  className="flex items-center gap-2 transition-colors hover:text-[#C9A45C]"
                >
                  <FiMail size={14} className="text-[#C9A45C]" />
                  hello@estatehouse.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin size={14} className="mt-0.5 shrink-0 text-[#C9A45C]" />
                <span>128 Harbor View Ave, Marina Point</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Estatehouse. All rights reserved.</p>
          <p className="text-slate-500">Designed for people who love where they live.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer