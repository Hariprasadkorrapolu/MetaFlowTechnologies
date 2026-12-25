import { useState } from 'react'
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Linkedin,
  Instagram,
} from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { FlowSparkle } from '../components/BrandPattern'

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  message: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.'
    }
    if (!form.mobile.trim()) {
      next.mobile = 'Please enter your mobile number.'
    } else if (form.mobile.replace(/[^\d]/g, '').length < 7) {
      next.mobile = 'Please enter a valid mobile number.'
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) {
      next.message = 'Please enter your message.'
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters long.'
    }
    return next
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: 'idle', message: '' })

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending your message.',
      })
      return
    }

    setSubmitting(true)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)

    try {
      if (SITE_CONFIG.contactFormEndpoint) {
        const payload = new FormData()
        payload.append('name', form.fullName.trim())
        payload.append('mobile', form.mobile.trim())
        payload.append('email', form.email.trim())
        payload.append('message', form.message.trim())
        payload.append('_replyto', form.email.trim())
        payload.append(
          '_subject',
          `New Enquiry from ${form.fullName.trim()} — MetaFlow Technologies`,
        )
        payload.append('_template', 'table')
        payload.append('_captcha', 'false')

        const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: payload,
          signal: controller.signal,
        })
        const data = await res.json().catch(() => null)
        if (!res.ok || (data && String(data.success).toLowerCase() === 'false')) {
          throw new Error(data?.message || 'Unable to send message right now.')
        }
        setForm(INITIAL_FORM)
        setStatus({
          type: 'success',
          message:
            data?.message?.toLowerCase().includes('activat')
              ? `Almost done! A one-time activation email has been sent to ${SITE_CONFIG.contact.email}. Click "Activate Form" in that inbox to receive all submissions.`
              : 'Thank you! Your message has been sent to MetaFlow Technologies. We will get back to you soon.',
        })
      } else {
        const subject = encodeURIComponent(`Website Enquiry from ${form.fullName.trim()}`)
        const body = encodeURIComponent(
          `Name: ${form.fullName.trim()}\nMobile: ${form.mobile.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`,
        )
        const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`
        setForm(INITIAL_FORM)
        setStatus({
          type: 'success',
          message:
            'Your enquiry has been validated! Click the button below to send it directly via your email app.',
          mailtoUrl,
        })
      }
    } catch (err) {
      const subject = encodeURIComponent(`Website Enquiry from ${form.fullName.trim()}`)
      const body = encodeURIComponent(
        `Name: ${form.fullName.trim()}\nMobile: ${form.mobile.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`,
      )
      const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`
      setStatus({
        type: 'error',
        message:
          err?.name === 'AbortError'
            ? `Request timed out. Please try again or email us directly at ${SITE_CONFIG.contact.email}.`
            : `${err?.message || 'Something went wrong while sending your message.'} You can also send it directly via email below.`,
        mailtoUrl,
      })
    } finally {
      clearTimeout(timeoutId)
      setSubmitting(false)
    }
  }

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-ice to-white py-16 sm:py-20">
        <div className="bg-flow-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-brand-blue">
            <FlowSparkle className="h-3.5 w-3.5" />
            Contact Us
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
            Get in <span className="text-brand-blue">Touch</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Have a question about our internships, certificates, or collaborations? Send us a
            message and the {SITE_CONFIG.brandName} team will respond shortly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Panel */}
            <div className="space-y-6 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-navy-950 p-8 text-white shadow-xl shadow-blue-950/10">
                <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-35" />
                <div className="relative">
                  <h2 className="font-display text-2xl font-extrabold">Contact Information</h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Connect with {SITE_CONFIG.brandName} through any of our official channels.
                  </p>

                  <div className="mt-7 space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Official Email
                        </div>
                        <a
                          href={`mailto:${SITE_CONFIG.contact.email}`}
                          className="mt-0.5 block font-medium text-white hover:text-blue-300 break-all"
                        >
                          {SITE_CONFIG.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Location
                        </div>
                        <div className="mt-0.5 font-medium text-white">
                          {SITE_CONFIG.contact.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Support Hours
                        </div>
                        <div className="mt-0.5 font-medium text-white">
                          {SITE_CONFIG.contact.hours}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Follow Us
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={SITE_CONFIG.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-blue hover:bg-brand-blue"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                      <a
                        href={SITE_CONFIG.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-brand-blue hover:bg-brand-blue"
                      >
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm lg:col-span-7">
              <h2 className="font-display text-2xl font-extrabold text-navy-900">
                Send Us a Message
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                All fields marked with * are required.
              </p>

              {/* Status Banner */}
              {status.type === 'success' && (
                <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{status.message}</span>
                  </div>
                  {status.mailtoUrl && (
                    <a
                      href={status.mailtoUrl}
                      className="ml-7 inline-flex w-fit items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email App
                    </a>
                  )}
                </div>
              )}

              {status.type === 'error' && (
                <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <span>{status.message}</span>
                  </div>
                  {status.mailtoUrl && (
                    <a
                      href={status.mailtoUrl}
                      className="ml-7 inline-flex w-fit items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send via Email App
                    </a>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Full Name <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                        errors.fullName
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue focus:ring-blue-100'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-semibold text-navy-900">
                      Mobile Number <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => handleChange('mobile', e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                        errors.mobile
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue focus:ring-blue-100'
                      }`}
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-navy-900">
                    Email Address <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                        : 'border-slate-200 focus:border-brand-blue focus:ring-blue-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy-900">
                    Message <span className="text-brand-blue">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us how we can help you..."
                    className={`mt-1.5 w-full resize-y rounded-xl border px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4 ${
                      errors.message
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                        : 'border-slate-200 focus:border-brand-blue focus:ring-blue-100'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-brand-blue-hover active:scale-[0.99] disabled:opacity-60 sm:w-auto cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
