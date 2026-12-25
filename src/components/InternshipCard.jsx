import {
  Code2,
  Globe,
  Layers,
  BrainCircuit,
  BarChart3,
  Sparkles,
  ShieldCheck,
  Lock,
  Smartphone,
  Clock,
  Wifi,
  ArrowUpRight,
} from 'lucide-react'
import { SITE_CONFIG } from '../config/site'

const ICON_MAP = {
  Code2,
  Globe,
  Layers,
  BrainCircuit,
  BarChart3,
  Sparkles,
  ShieldCheck,
  Lock,
  Smartphone,
}

export default function InternshipCard({ internship }) {
  const Icon = ICON_MAP[internship.icon] || Code2

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-xl hover:shadow-blue-900/5">
      {/* Subtle top blue-navy accent ribbon echoing the logo */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-blue via-blue-500 to-navy-900 opacity-80 transition-opacity group-hover:opacity-100" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-ice text-brand-blue ring-1 ring-blue-100 transition-colors duration-200 group-hover:bg-brand-blue group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-navy-800">
          {internship.category}
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl font-bold text-navy-900 group-hover:text-brand-blue transition-colors">
        {internship.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
        {internship.description}
      </p>

      {/* Highlights */}
      {internship.highlights && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {internship.highlights.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-brand-ice px-2.5 py-1 text-[11px] font-medium text-brand-blue"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Meta details */}
      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-brand-blue shrink-0" />
          <span className="truncate">{internship.duration}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wifi className="h-3.5 w-3.5 text-brand-blue shrink-0" />
          <span className="truncate">{internship.mode}</span>
        </div>
      </div>

      {/* Single common Google Form Apply Now button */}
      <a
        href={SITE_CONFIG.googleFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-blue active:scale-[0.98]"
      >
        Apply Now
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </article>
  )
}
