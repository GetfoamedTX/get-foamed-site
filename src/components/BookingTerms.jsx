import { config } from "../config.js"
import SectionHeading from "./SectionHeading.jsx"

/* How Booking Works: reservation fee, balance, and what the customer provides. */
export default function BookingTerms() {
  const t = config.bookingTerms
  return (
    <section id="booking-terms" className="relative py-16 lg:py-20 bg-brand-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} />
        <ol className="mt-10 space-y-4">
          {t.steps.map((step, i) => (
            <li key={i} className="flex gap-4 rounded-2xl bg-white border border-brand-100 p-5 shadow-[0_4px_15px_rgba(26,111,191,0.06)]">
              <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-accent-500 font-display text-navy">
                {i + 1}
              </span>
              <p className="text-slate-700 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
