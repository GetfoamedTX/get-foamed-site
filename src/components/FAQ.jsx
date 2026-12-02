import { useState } from "react"
import { config } from "../config.js"
import Icon from "./Icon.jsx"
import SectionHeading from "./SectionHeading.jsx"
import CtaButton from "./CtaButton.jsx"

export default function FAQ() {
  const f = config.faq
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-50/60 to-white scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={f.eyebrow} heading={f.heading} />

        <div className="mt-12 space-y-3">
          {f.items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div
                key={i}
                className={`rounded-3xl bg-white ring-1 transition-shadow ${
                  isOpen
                    ? "ring-brand-200 shadow-[0_14px_34px_-18px_rgba(13,148,136,0.4)]"
                    : "ring-brand-100"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-5"
                  >
                    <span className="font-display font-700 text-lg text-slate-900">{item.q}</span>
                    <span
                      className={`grid place-items-center w-8 h-8 shrink-0 rounded-full transition-all duration-300 ${
                        isOpen ? "bg-brand-500 text-white rotate-180" : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      <Icon name="chevron" className="w-5 h-5" />
                    </span>
                  </button>
                </h3>
                <div className={`faq-panel ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="px-5 sm:px-6 pb-5 -mt-1 text-slate-600 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600">Still have a question?</p>
          <CtaButton href={`#${config.cta.targetId}`} size="lg" className="mt-3">
            {config.cta.label}
          </CtaButton>
        </div>
      </div>
    </section>
  )
}
