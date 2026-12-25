import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { FAQS } from '../data/content'
import { FlowSparkle } from '../components/BrandPattern'
import FaqIllustration from '../components/FaqIllustration'

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <div className="animate-page-enter bg-[#f8faff]">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-blue-100/70 bg-white pb-12 pt-14 sm:pt-16">
        <div className="bg-flow-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-brand-ice px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue">
            <FlowSparkle className="h-3.5 w-3.5" />
            Help Center
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
            Frequently Asked <span className="text-brand-blue">Questions</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Quick answers to common questions about {SITE_CONFIG.brandName} internships, tasks,
            and certification.
          </p>
        </div>
      </section>

      {/* 2-Column Layout: Question-Mark Illustration Left + Accordion Right */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Question-Mark Man Illustration (Sticky on Desktop) */}
          <div className="flex justify-center lg:sticky lg:top-28 lg:col-span-5">
            <FaqIllustration className="w-full max-w-[440px]" />
          </div>

          {/* Right: Clean Accordion Cards */}
          <div className="space-y-3 lg:col-span-7">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-brand-blue/50 shadow-md shadow-blue-900/5'
                      : 'border-slate-200/90 shadow-xs hover:border-blue-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-4.5 cursor-pointer"
                  >
                    <span className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 shrink-0 font-display text-sm font-extrabold ${
                          isOpen ? 'text-brand-blue' : 'text-navy-900'
                        }`}
                      >
                        {index + 1}.
                      </span>
                      <span
                        className={`font-display text-[15px] font-bold leading-snug sm:text-base ${
                          isOpen ? 'text-brand-blue' : 'text-navy-950'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-200 ${
                        isOpen
                          ? 'bg-navy-950 text-white'
                          : 'bg-brand-blue text-white hover:bg-brand-blue-hover'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <div className="accordion-content" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
