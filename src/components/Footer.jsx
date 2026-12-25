import { Mail, MapPin, Linkedin, Instagram } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { FlowSparkle } from './BrandPattern'

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      {/* Subtle dark dot pattern echoing logo nodes */}
      <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-11 w-13 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
                <img
                  src="/metaflow-logo.png"
                  alt="MetaFlow Technologies logo"
                  className="h-full w-full scale-125 object-cover object-center"
                />
              </div>
              <div className="leading-none">
                <span className="block font-display text-lg font-extrabold tracking-tight text-white">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="mt-0.5 block text-[10px] font-bold tracking-[0.26em] text-blue-400">
                  {SITE_CONFIG.subName}
                </span>
              </div>
            </div>
            <div className="space-y-2 text-sm leading-relaxed text-slate-300">
              <p className="font-bold text-white">{SITE_CONFIG.tagline}</p>
              <p>
                Empowering tomorrow&apos;s innovators through practical learning, real-world
                projects, and technology-driven opportunities.
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <FlowSparkle className="h-3.5 w-3.5 text-blue-400" />
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {[
                { id: 'home', label: 'Home' },
                { id: 'internships', label: 'Internships' },
                { id: 'about', label: 'About Us' },
                { id: 'faqs', label: 'FAQs' },
                { id: 'contact', label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="transition-colors hover:text-blue-400 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
              <FlowSparkle className="h-3.5 w-3.5 text-blue-400" />
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{SITE_CONFIG.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center border-t border-white/10 pt-6 text-xs text-slate-400 sm:justify-between sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
