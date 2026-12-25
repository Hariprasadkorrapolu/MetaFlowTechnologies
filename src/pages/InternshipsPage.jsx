import { useState } from 'react'
import { FlowSparkle } from '../components/BrandPattern'
import { INTERNSHIPS } from '../data/content'
import InternshipCard from '../components/InternshipCard'

const CATEGORIES = ['All', 'Engineering', 'Web', 'AI & Data', 'Quality', 'Security', 'Mobile']

export default function InternshipsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filtered =
    selectedCategory === 'All'
      ? INTERNSHIPS
      : INTERNSHIPS.filter((item) => item.category === selectedCategory)

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-ice to-white py-14 sm:py-18">
        <div className="bg-flow-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-semibold text-brand-blue">
            <FlowSparkle className="h-3.5 w-3.5" />9 Available Domains
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
            Internship <span className="text-brand-blue">Opportunities</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Choose from a wide range of in-demand technology domains and start your learning
            journey today.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-brand-blue text-white shadow-sm shadow-blue-600/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-blue hover:text-brand-blue'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((internship) => (
              <InternshipCard key={internship.id} internship={internship} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
