import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone, FiMail } from 'react-icons/fi'

const CONTACT_ACTIONS = [
  {
    label: 'Chat on WhatsApp',
    icon: FaWhatsapp,
    href: 'https://wa.me/9372830421',
    bg: 'bg-[#25D366] hover:bg-[#20bd5a]',
  },
  {
    label: 'Call us',
    icon: FiPhone,
    href: 'tel:+9372830421',
    bg: 'bg-[#0F1B2B] hover:bg-[#1a2a40]',
  },
  {
    label: 'Email us',
    icon: FiMail,
    href: 'mailto:jpujari575@gmail.com',
    bg: 'bg-[#C9A45C] hover:bg-[#dab873]',
  },
]

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      {CONTACT_ACTIONS.map(({ label, icon: Icon, href, bg }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          aria-label={label}
          className="group relative flex items-center"
        >
          {/* Tooltip */}
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-[#0F1B2B] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            {label}
          </span>

          {/* Icon button */}
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-110 sm:h-14 sm:w-14 ${bg}`}
          >
            <Icon size={22} />
          </span>
        </a>
      ))}
    </div>
  )
}

export default FloatingContact