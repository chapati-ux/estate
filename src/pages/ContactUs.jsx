import React, { useState,useEffect } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiClock } from 'react-icons/fi'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const CONTACT_INFO = [
  { icon: FiPhone, label: '+1 (555) 234-7890', href: 'tel:+15552347890' },
  { icon: FiMail, label: 'hello@estatehouse.com', href: 'mailto:hello@estatehouse.com' },
  { icon: FiMapPin, label: '128 Harbor View Ave, Marina Point', href: '#' },
  { icon: FiClock, label: 'Mon – Sat, 9:00 AM – 6:00 PM', href: null },
]

const validate = (values) => {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.message.trim()) errors.message = 'Please add a short message.'
  return errors
}

const ContactUs = () => {

    useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, []);

  const [values, setValues] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')
    try {
      // Replace this with your real submission logic, e.g.:
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(values),
      // })
      await new Promise((resolve) => setTimeout(resolve, 900))
      setStatus('success')
      setValues(INITIAL_FORM)
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-white pb-24 pt-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Page header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#C9A45C]">
            Get in Touch
          </span>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#0F1B2B] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you're buying, selling, or just exploring the market,
            send us a note and one of our agents will get back to you within
            one business day.
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Left: info */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl text-[#0F1B2B]">Our Office</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Stop by, call, or send a message — however you'd like to
              reach us, we're here to help.
            </p>

            <ul className="mt-8 space-y-4">
              {CONTACT_INFO.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      className="flex items-center gap-3 text-sm text-slate-700 transition-colors hover:text-[#C9A45C]"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F7F5F0] text-[#C9A45C]">
                        <Icon size={16} />
                      </span>
                      {label}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-[#F7F5F0] text-[#C9A45C]">
                        <Icon size={16} />
                      </span>
                      {label}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Map placeholder */}
            <div className="mt-10 aspect-[4/3] w-full overflow-hidden rounded-sm border border-slate-200 shadow-sm">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8700.12256708409!2d73.03626441083637!3d18.974434860991447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3ac5be5059d%3A0xf73a7e10dfd90f42!2sSai%20Charan%20flowers!5e0!3m2!1sen!2sin!4v1783773223425!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="Sai Charan Flowers Location"
  />
</div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center rounded-sm border border-[#C9A45C]/30 bg-[#F7F5F0] px-8 py-16 text-center">
                <FiCheckCircle className="mb-4 text-[#C9A45C]" size={40} />
                <h3 className="font-serif text-2xl text-[#0F1B2B]">
                  Message sent
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600">
                  Thanks for reaching out — a member of our team will be in
                  touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-medium text-[#C9A45C] underline underline-offset-4 hover:text-[#0F1B2B]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`w-full rounded-sm border bg-[#F7F5F0] px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-400'
                          : 'border-slate-200 focus:border-[#C9A45C] focus:ring-[#C9A45C]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                    >
                      Phone{' '}
                      <span className="normal-case text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-sm border border-slate-200 bg-[#F7F5F0] px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:border-[#C9A45C] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C9A45C]"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className={`w-full rounded-sm border bg-[#F7F5F0] px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-red-400 focus:ring-red-400'
                        : 'border-slate-200 focus:border-[#C9A45C] focus:ring-[#C9A45C]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us what you're looking for..."
                    className={`w-full resize-none rounded-sm border bg-[#F7F5F0] px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-1 ${
                      errors.message
                        ? 'border-red-400 focus:ring-red-400'
                        : 'border-slate-200 focus:border-[#C9A45C] focus:ring-[#C9A45C]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {status === 'error' && (
                  <p className="mt-4 text-sm text-red-500">
                    Something went wrong sending your message. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0F1B2B] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1a2a40] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    'Sending…'
                  ) : (
                    <>
                      Send Message <FiSend size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default ContactUs