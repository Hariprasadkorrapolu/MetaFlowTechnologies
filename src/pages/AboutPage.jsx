import {
  Target,
  Eye,
  Code2,
  Rocket,
  Cpu,
  TrendingUp,
  ArrowRight,
  Globe,
  Wrench,
  Award,
  Laptop,
} from 'lucide-react'
import { FlowSparkle } from '../components/BrandPattern'

const HERO_STATS = [
  { value: '9+', label: 'Tech Domains', icon: Globe },
  { value: '100%', label: 'Hands-On Tasks', icon: Wrench },
  { value: 'Verified', label: 'Certificates', icon: Award },
  { value: 'Flexible', label: 'Virtual Learning', icon: Laptop },
]

const APART_CARDS = [
  {
    num: '01',
    title: 'Learn by Doing',
    description:
      'Real tasks and practical mini-projects designed to build genuine engineering muscle instead of passive watching.',
    icon: Code2,
  },
  {
    num: '02',
    title: 'Build with Purpose',
    description:
      'Turn ideas into working solutions across 9 distinct domains spanning Software, Full Stack, AI, and Cybersecurity.',
    icon: Rocket,
  },
  {
    num: '03',
    title: 'Explore Technology',
    description:
      'Discover emerging innovations, modern development stacks, and real-world workflows that keep you ahead.',
    icon: Cpu,
  },
  {
    num: '04',
    title: 'Grow with Confidence',
    description:
      "Develop portfolio-ready skills and verifiable credentials for tomorrow's technology opportunities.",
    icon: TrendingUp,
  },
]

export default function AboutPage({ onNavigate }) {
  return (
    <div className="animate-page-enter bg-[#f8faff]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-ice via-[#f5f9ff] to-white pb-14 pt-16 sm:pt-20">
        <div className="bg-flow-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue shadow-xs">
            <FlowSparkle className="h-3.5 w-3.5" />
            About MetaFlow
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl lg:text-[3.5rem]">
            Turning Tech Curiosity Into
            <br />
            <span className="text-brand-blue">Real-World Creation.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            We are <strong className="text-navy-950">MetaFlow Technologies</strong>, a
            technology-driven initiative empowering aspiring developers to move beyond learning and
            start building.
          </p>

          {/* 4 Stat Pills Row */}
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {HERO_STATS.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-left shadow-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-ice text-brand-blue">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="leading-tight">
                    <div className="font-display text-sm font-extrabold text-navy-950">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Micro Tagline Pill */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-1.5 text-xs font-semibold text-navy-900 shadow-xs">
            <span>Learn</span>
            <span className="text-brand-blue">·</span>
            <span>Build</span>
            <span className="text-brand-blue">·</span>
            <span>Innovate</span>
            <span className="text-brand-blue">·</span>
            <span>Grow</span>
          </div>
        </div>
      </section>

      {/* 2. Split Showcase Card — Who We Are & What We Build */}
      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-blue-950/5">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Text Column */}
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <span className="inline-flex w-fit items-center rounded-full bg-brand-ice px-3.5 py-1 text-[11px] font-bold text-brand-blue ring-1 ring-blue-100">
                  Who We Are &amp; What We Build
                </span>

                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-navy-950 sm:text-4xl">
                  Learn Beyond Limits.
                  <br />
                  Build Beyond Imagination.
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  Through practical internships, emerging technologies, and project-based
                  experiences, we help students transform classroom knowledge into skills that
                  matter and gain direct exposure to modern tech stacks.
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('internships')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue transition-colors hover:text-navy-950 cursor-pointer"
                  >
                    Explore 9 Domains
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Deep Navy Visual Column */}
              <div className="relative min-h-[280px] overflow-hidden bg-gradient-to-br from-[#040b1d] via-[#071947] to-[#004CE8] lg:col-span-6 lg:min-h-[340px]">
                <img
                  src="/about-ecosystem.jpg"
                  alt="MetaFlow Technologies isometric ecosystem"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Sets MetaFlow Apart? */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 sm:py-18">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            What Sets MetaFlow Apart?
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            A student-first approach to technical skill development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {APART_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.num}
                className="group relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-blue-900/5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-ice text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-slate-200 group-hover:text-blue-200">
                    {card.num}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base font-extrabold text-navy-950">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. Our Core Pillars (Vision & Mission) */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Our Core Pillars
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Our Vision */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs sm:p-9">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-ice text-brand-blue">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-navy-950">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  To inspire a generation that doesn&apos;t just follow technology but creates it.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-brand-blue">
                Empowerment · Global Access · Peer Innovation
              </div>
            </div>

            {/* Our Mission */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#040b1d] via-[#071947] to-[#0b2a73] p-8 text-white shadow-xl shadow-blue-950/15 sm:p-9">
              <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/30 text-blue-300 ring-1 ring-white/15">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-white">Our Mission</h3>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  Making technology learning practical, accessible, and experience-driven.
                </p>
              </div>
              <div className="relative mt-6 border-t border-white/15 pt-4 text-xs font-semibold text-blue-300">
                Hands-on Rigor · Portfolio Building · Recognized Credentials
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ready to Build Your Tech Future? */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 sm:py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#040b1d] via-[#071947] to-[#004CE8] px-7 py-12 text-center text-white shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-14">
          <div className="bg-flow-grid-dark pointer-events-none absolute inset-0 opacity-35" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/25 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Build Your Tech Future?
            </h2>
            <p className="mt-2.5 text-sm text-blue-100/90 sm:text-base">
              Your ideas deserve action. Your skills deserve a platform. Start building with
              MetaFlow today.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center">
              <button
                type="button"
                onClick={() => onNavigate('internships')}
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-navy-950 shadow-lg transition-all hover:bg-blue-50 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Internships
                <ArrowRight className="h-4 w-4 text-brand-blue" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
