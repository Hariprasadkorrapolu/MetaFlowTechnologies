import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
  BrainCircuit,
  BarChart3,
  Sparkles,
  ShieldCheck,
  Lock,
  Smartphone,
  GraduationCap,
  Award,
  Laptop,
  Users,
  Rocket,
  Send,
  MailCheck,
  Share2,
} from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { INTERNSHIPS, HOW_IT_WORKS_STEPS } from '../data/content'
import { FlowSparkle, HeroFlowBackdrop } from '../components/BrandPattern'

const DOMAIN_ICON_MAP = {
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

// Explicit mosaic order so the 3-column grid packs cleanly with ZERO gaps:
// Row 1: Generative AI (2) + Software Development (1) = 3
// Row 2: Web Development (1) + Full Stack Development (2) = 3
// Row 3: Machine Learning (2) + Data Science (1) = 3
// Row 4: Software Testing (1) + Cybersecurity (1) + Android Development (1) = 3
const MOSAIC_ORDER = [
  'full-stack-development',
  'software-development',
  'web-development',
  'generative-ai',
  'machine-learning',
  'data-science',
  'software-testing',
  'cybersecurity',
  'android-development',
]

const MOSAIC_HIGHLIGHTS = new Set([
  'generative-ai',
  'full-stack-development',
  'machine-learning',
])

const DOMAIN_STYLES = {
  'full-stack-development': {
    surface:
      'border-blue-500/40 bg-gradient-to-br from-navy-950 via-[#0a1d4d] to-[#004CE8] text-white shadow-xl shadow-blue-950/20',
    iconBg: 'bg-white/15 text-blue-200 ring-1 ring-white/25',
    badge: 'bg-white/15 text-blue-100 border-white/20',
    badgeLabel: 'Featured Track',
    title: 'text-white',
    desc: 'text-blue-100/90',
    tag: 'bg-white/12 text-blue-50',
    meta: 'text-blue-200',
    divider: 'border-white/15',
    btn: 'cta-shine relative overflow-hidden bg-white text-navy-950 shadow-[0_0_20px_rgba(255,255,255,0.25)] ring-1 ring-white/60 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-[0_0_26px_rgba(96,165,250,0.45)]',
  },
  'generative-ai': {
    surface:
      'border-blue-200 bg-gradient-to-br from-[#eef4ff] via-[#e2ecff] to-[#d4e4ff] text-navy-950 shadow-md shadow-blue-900/5 hover:border-brand-blue',
    iconBg: 'bg-gradient-to-br from-[#004CE8] to-[#061029] text-white shadow-blue-600/25',
    badge: 'bg-brand-blue text-white border-brand-blue',
    badgeLabel: 'Featured · Trending',
    title: 'text-navy-950',
    desc: 'text-slate-700',
    tag: 'bg-white/85 text-navy-900 ring-1 ring-blue-200/70',
    meta: 'text-slate-600',
    divider: 'border-blue-200/80',
    btn: 'cta-shine relative overflow-hidden bg-gradient-to-r from-brand-blue to-blue-500 text-white shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/40',
  },
  'machine-learning': {
    surface:
      'border-blue-900/30 bg-gradient-to-r from-[#061029] via-[#0d2252] to-[#11317a] text-white shadow-xl shadow-blue-950/20',
    iconBg: 'bg-gradient-to-br from-[#1e6bff] to-[#60a5fa] text-white shadow-blue-500/35',
    badge: 'bg-blue-500/25 text-blue-200 border-blue-400/35',
    badgeLabel: 'Featured · AI Track',
    title: 'text-white',
    desc: 'text-slate-200',
    tag: 'bg-white/10 text-blue-100',
    meta: 'text-blue-200',
    divider: 'border-white/15',
    btn: 'cta-shine relative overflow-hidden bg-gradient-to-r from-brand-blue to-sky-500 text-white shadow-lg shadow-blue-500/35 ring-1 ring-white/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/45',
  },
  'software-development': {
    iconBg: 'bg-gradient-to-br from-[#004CE8] to-[#2563EB] text-white',
    badge: 'bg-blue-50 text-brand-blue border-blue-100',
  },
  'web-development': {
    iconBg: 'bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-white',
    badge: 'bg-sky-50 text-sky-700 border-sky-100',
  },
  'data-science': {
    iconBg: 'bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] text-white',
    badge: 'bg-teal-50 text-teal-700 border-teal-100',
  },
  'software-testing': {
    iconBg: 'bg-gradient-to-br from-[#4338CA] to-[#818CF8] text-white',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  },
  cybersecurity: {
    iconBg: 'bg-gradient-to-br from-[#061029] to-[#1E3A8A] text-white',
    badge: 'bg-slate-100 text-navy-900 border-slate-200',
  },
  'android-development': {
    iconBg: 'bg-gradient-to-br from-[#059669] to-[#34D399] text-white',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
}

const WHY_CHOOSE_CARDS = [
  {
    title: 'Practical Learning',
    description: 'Work on real-world tasks and projects.',
    icon: Code2,
  },
  {
    title: 'Skill Development',
    description: 'Build in-demand, industry-relevant skills.',
    icon: Layers,
  },
  {
    title: 'Flexible & Virtual',
    description: 'Intern from anywhere, at your own pace.',
    icon: Users,
  },
  {
    title: 'Completion Certificate',
    description: 'Get a verifiable internship certificate.',
    icon: Award,
  },
]

const STEP_ICONS = [Send, MailCheck, Laptop, Share2, Award]

const ORDERED_INTERNSHIPS = MOSAIC_ORDER.map((id) =>
  INTERNSHIPS.find((item) => item.id === id),
).filter(Boolean)

export default function HomePage({ onNavigate }) {
  return (
    <div className="animate-page-enter bg-[#f8faff]">
      {/* 1. Ultra-Wide Trendy Hero Banner */}
      <section className="w-full px-3 pb-8 pt-4 sm:px-5 lg:px-6 lg:pt-5">
        <div className="relative mx-auto w-full max-w-[1560px] overflow-hidden rounded-[2rem] border border-blue-100/90 bg-gradient-to-br from-[#f4f8ff] via-[#ecf3ff] to-[#dfebff] shadow-lg shadow-blue-950/5">
          {/* Logo-inspired ambient dot-grid + infinity ribbon + soft blue orbs */}
          <div className="bg-flow-grid pointer-events-none absolute inset-0 opacity-60" />
          <HeroFlowBackdrop />
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 top-10 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative grid grid-cols-1 items-center gap-10 px-6 pb-8 pt-8 sm:px-10 sm:pt-10 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:pb-0 lg:pt-14">
            {/* Hero Copy */}
            <div className="pb-2 lg:col-span-7 lg:pb-12">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-navy-900 shadow-xs ring-1 ring-blue-100">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  2027 Cohort Open
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue/10 px-3.5 py-1.5 text-xs font-semibold text-brand-blue">
                  <Rocket className="h-3.5 w-3.5" />
                  Technology Internships for Students
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-navy-950 sm:text-5xl lg:text-[3.85rem]">
                Kickstart Your
                <br />
                Tech Career with{' '}
                <span className="relative inline-block bg-gradient-to-r from-brand-blue via-blue-500 to-navy-900 bg-clip-text text-transparent">
                  MetaFlow
                  <span
                    className="absolute -bottom-1.5 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-brand-blue to-blue-400 opacity-80"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Gain real-world experience, work on hands-on tasks, and build industry-relevant
                skills through our expert-designed virtual internship programs.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('internships')}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-brand-blue-hover hover:-translate-y-0.5 cursor-pointer"
                >
                  Explore Internships
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white/90 px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all hover:border-brand-blue hover:text-brand-blue cursor-pointer"
                >
                  About Us
                </button>
              </div>

              {/* Subtle bottom trust strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-navy-900 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-brand-blue" />
                  Hands-on Learning
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-brand-blue" />
                  Industry Recognized
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Laptop className="h-4 w-4 text-brand-blue" />
                  Virtual &amp; Flexible
                </span>
              </div>
            </div>

            {/* Hero Student Visual + 3 Animated Floating Cards */}
            <div className="relative flex justify-center lg:col-span-5 lg:self-end">
              <div className="relative">
                {/* Glow ring behind photo */}
                <div className="pointer-events-none absolute -inset-3 rounded-t-[3rem] rounded-b-[2rem] bg-gradient-to-tr from-brand-blue/30 via-blue-300/20 to-navy-900/20 blur-xl lg:rounded-b-none" />

                <img
                  src="/hero-student.jpg"
                  alt="Student intern holding a laptop"
                  className="relative z-10 h-[320px] w-full max-w-[400px] rounded-t-[2.5rem] rounded-b-[2rem] border-4 border-white/85 object-cover object-top shadow-2xl shadow-blue-950/15 sm:h-[390px] lg:h-[430px] lg:rounded-b-none lg:border-b-0"
                />

                {/* Floating Card 1: 9+ Internship Tracks */}
                <div className="animate-float-card-a absolute right-0 top-10 z-20 rounded-2xl border border-white bg-white/95 p-3.5 shadow-lg shadow-blue-950/10 backdrop-blur-md sm:-right-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-blue-500 text-white shadow-sm">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div className="mt-2 font-display text-lg font-extrabold leading-none text-navy-950">
                    9+
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-slate-600">
                    Internship Tracks
                  </div>
                </div>

                {/* Floating Card 2: 5,000+ Student Interns */}
                <div className="animate-float-card-b absolute bottom-14 left-0 z-20 rounded-2xl border border-white bg-white/95 p-3.5 shadow-lg shadow-blue-950/10 backdrop-blur-md sm:-left-6">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-ice text-brand-blue">
                    <Users className="h-4 w-4" />
                  </div>
                  <div className="mt-2 font-display text-lg font-extrabold leading-none text-navy-950">
                    5,000+
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-slate-600">
                    Student Interns
                  </div>
                </div>

                {/* Floating Card 3: Certificate of Completion */}
                <div className="animate-float-card-c absolute bottom-5 right-0 z-20 rounded-2xl border border-white/20 bg-navy-950 p-3.5 text-white shadow-xl shadow-navy-950/25 sm:-right-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-white">
                    <Award className="h-4 w-4" />
                  </div>
                  <div className="mt-2 font-display text-xs font-extrabold leading-tight">
                    Certificate
                  </div>
                  <div className="text-[11px] font-medium text-blue-200">of Completion</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore Our Internship Opportunities — Mosaic Bento Grid */}
      <section
        id="internships-section"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-ice px-4 py-1.5 text-xs font-semibold text-brand-blue ring-1 ring-blue-100">
              <FlowSparkle className="h-3.5 w-3.5" />
              Internship Programs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Your Dream Tech Career Begins Today!
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
              Dive into Generative AI, Full Stack Development &amp; Machine Learning — pick your
              track and start building.
            </p>
          </div>

          {/* Mosaic Grid */}
          <div className="mt-9 grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ORDERED_INTERNSHIPS.map((item) => {
              const Icon = DOMAIN_ICON_MAP[item.icon] || Code2
              const isHighlighted = MOSAIC_HIGHLIGHTS.has(item.id)
              const s = DOMAIN_STYLES[item.id] || {}

              return (
                <article
                  key={item.id}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${isHighlighted
                    ? `lg:col-span-2 ${s.surface}`
                    : 'border-slate-200/80 bg-white text-navy-950 shadow-xs hover:border-brand-blue/40 hover:shadow-xl hover:shadow-blue-900/10'
                    }`}
                >
                  {/* Decorative mosaic grid dots on highlighted dark tiles */}
                  {(item.id === 'full-stack-development' || item.id === 'machine-learning') &&
                    isHighlighted && (
                      <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-30" />
                    )}

                  {/* Top bar: Icon + Badge */}
                  <div className="relative flex items-start justify-between gap-3">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl shadow-lg transition-transform duration-300 group-hover:scale-110 ${s.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold ${s.badge}`}
                    >
                      {isHighlighted && <FlowSparkle className="h-3 w-3" />}
                      {isHighlighted && s.badgeLabel ? s.badgeLabel : item.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className={`relative mt-5 ${isHighlighted ? 'max-w-xl' : ''}`}>
                    <h3
                      className={`font-display font-extrabold tracking-tight ${isHighlighted
                        ? `text-2xl sm:text-3xl ${s.title}`
                        : 'text-xl text-navy-950 group-hover:text-brand-blue transition-colors'
                        }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 leading-relaxed ${isHighlighted ? `text-sm sm:text-[15px] ${s.desc}` : 'text-sm text-slate-600'
                        }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights / tags */}
                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${isHighlighted && s.tag
                          ? s.tag
                          : 'bg-brand-ice text-brand-blue'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Meta + Apply Now CTA Button */}
                  <div
                    className={`relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${isHighlighted && s.divider ? s.divider : 'border-slate-100'
                      }`}
                  >
                    <span
                      className={`text-xs font-semibold ${isHighlighted && s.meta ? s.meta : 'text-slate-500'
                        }`}
                    >
                      {item.duration} · {item.mode}
                    </span>

                    <a
                      href={SITE_CONFIG.googleFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-xs font-extrabold tracking-wide transition-all duration-200 active:scale-[0.97] ${isHighlighted && s.btn
                        ? s.btn
                        : 'bg-gradient-to-r from-navy-950 via-[#0a1d4d] to-brand-blue text-white shadow-md shadow-blue-900/15 hover:-translate-y-0.5 hover:from-brand-blue hover:to-blue-500 hover:shadow-lg hover:shadow-blue-600/30'
                        }`}
                    >
                      Apply Now
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* 3. Why Choose MetaFlow? — Catchy Full-Width Horizontal Dark Navy Band */}
        <section
          id="why-choose-section"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-6 sm:px-6 lg:px-8"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-6 py-12 text-white shadow-xl shadow-blue-950/15 sm:px-10 sm:py-14">
            <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-35" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-blue/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />

            <div className="relative">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-4 py-1 text-xs font-semibold text-blue-200">
                  <FlowSparkle className="h-3.5 w-3.5 text-blue-300" />
                  The MetaFlow Advantage
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Why Choose MetaFlow?
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {WHY_CHOOSE_CARDS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/10"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-blue-400 text-white shadow-lg shadow-blue-600/30 transition-transform duration-200 group-hover:scale-110">
                        <Icon className="h-7 w-7" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. How It Works? — Sleek 5-Step Connected Journey */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-ice px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue ring-1 ring-blue-100">
              <FlowSparkle className="h-3.5 w-3.5" />
              Simple 5-Step Journey
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
              How It{' '}
              <span className="relative inline-block">
                Works?
                <span
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-brand-blue to-blue-400"
                  aria-hidden="true"
                />
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
              Your streamlined path from ambition to verified tech credentials.
            </p>
          </div>

          <div className="relative mt-12">
            {/* Horizontal connecting line with traveling electric spark (desktop) */}
            <div
              className="pointer-events-none absolute left-[8%] right-[8%] top-1/2 hidden h-0.5 -translate-y-1/2 overflow-visible bg-gradient-to-r from-blue-100 via-blue-300 to-brand-blue lg:block"
              aria-hidden="true"
            >
              {/* Glowing spark streak */}
              <span className="animate-spark-travel absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
                <span className="h-0.5 w-16 bg-gradient-to-r from-transparent via-sky-400 to-white blur-[1px]" />
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <span className="absolute h-5 w-5 rounded-full bg-brand-blue/45 blur-sm" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(0,76,232,0.85)]" />
                </span>
              </span>
            </div>

            <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const Icon = STEP_ICONS[idx] || Award
                const isFinal = idx === HOW_IT_WORKS_STEPS.length - 1
                return (
                  <div key={item.step} className="relative flex">
                    <div
                      className={`group relative flex w-full flex-col items-center justify-between rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1.5 ${isFinal
                        ? 'border-blue-500 bg-gradient-to-br from-[#004CE8] via-[#1b69ff] to-[#003ec2] text-white shadow-xl shadow-blue-600/30'
                        : 'border-slate-200/90 bg-white text-navy-950 shadow-xs hover:border-brand-blue/40 hover:shadow-xl hover:shadow-blue-900/10'
                        }`}
                    >
                      {/* Faint large step numeral top-right */}
                      <span
                        className={`absolute right-4 top-3.5 font-display text-2xl font-extrabold leading-none ${isFinal ? 'text-white/90' : 'text-slate-200 group-hover:text-blue-200'
                          }`}
                      >
                        {item.step}
                      </span>

                      {/* Icon ring */}
                      <div className="mt-2 flex flex-col items-center">
                        <div
                          className={`flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${isFinal
                            ? 'bg-white/20 text-white ring-1 ring-white/30'
                            : 'bg-brand-ice text-brand-blue ring-1 ring-blue-100'
                            }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>

                        <h3
                          className={`mt-5 font-display text-base font-extrabold ${isFinal ? 'text-white' : 'text-navy-950'
                            }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`mt-2 text-xs leading-relaxed ${isFinal ? 'text-blue-100' : 'text-slate-600'
                            }`}
                        >
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom pill badge */}
                      <span
                        className={`mt-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${isFinal
                          ? 'bg-white/20 text-white ring-1 ring-white/25'
                          : 'bg-brand-ice text-brand-blue ring-1 ring-blue-100/80'
                          }`}
                      >
                        <Icon className="h-3 w-3" />
                        {item.badge}
                      </span>
                    </div>

                    {/* Connector dot between cards (desktop) */}
                    {!isFinal && (
                      <span
                        className="animate-dot-pulse pointer-events-none absolute -right-2.5 top-1/2 z-20 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-brand-blue lg:block"
                        style={{ animationDelay: `${idx * 0.45}s` }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 5. Ready to Start Your Internship? — Dark Navy to Electric Blue Banner */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-[#040b1d] via-[#071947] to-[#004CE8] px-7 py-10 text-white shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-12">
            <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-35" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/25 blur-3xl" />

            <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-100 backdrop-blur-xs">
                  <Rocket className="h-3.5 w-3.5 text-blue-300" />
                  Cohort Now Open
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Your Journey Starts With One Step.
                </h2>
                <p className="mt-2 max-w-xl text-sm text-blue-100/90 sm:text-base">
                  Take your first step towards practical experience. Explore technology, work on
                  projects, and build skills with MetaFlow.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-center">
                <a
                  href={SITE_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-shine group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-white py-3.5 pl-9 pr-3.5 text-base font-extrabold tracking-tight text-navy-950 shadow-[0_0_32px_rgba(255,255,255,0.28)] ring-2 ring-white/60 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(96,165,250,0.55)] active:scale-[0.98] sm:py-4 sm:pl-11 sm:pr-4 sm:text-lg"
                >
                  <span className="relative z-10">Start Your Journey</span>
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-blue-500 text-white shadow-md shadow-blue-600/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:rotate-12 sm:h-12 sm:w-12">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
    </div>
  )
}
