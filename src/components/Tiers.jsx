import { config } from "../config.js"
import Icon from "./Icon.jsx"
import SectionHeading from "./SectionHeading.jsx"
import CtaButton from "./CtaButton.jsx"

export default function Tiers() {
  const t = config.tiers
  return (
    <section id="tiers" className="relative py-20 lg:py-28 bg-white scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} intro={t.intro} />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {t.items.map((item, i) => (
            <div
              key={i}
              className="group rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100/70 border-2 border-transparent hover:border-brand-400 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(26,111,191,0.12)]"
            >
              <span className="inline-block font-display text-sm text-accent-600 bg-accent-500/15 px-3.5 py-1 rounded-full">
                {item.tier}
              </span>
              <div className="mt-4 mx-auto grid place-items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/25">
                <Icon name={item.icon} className="w-8 h-8" />
              </div>
              <div className="mt-4 font-display text-xl text-navy">{item.guests}</div>
              <div className="mt-1.5 text-sm font-700 text-brand-600">{item.cannons}</div>
              <div className="mt-1 text-xs text-slate-500">{item.note}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-slate-700 font-600">{t.ctaText}</p>
          <CtaButton href={`#${config.cta.targetId}`} size="lg" className="mt-5">
            <Icon name="chat" className="w-5 h-5" />
            {t.ctaLabel}
          </CtaButton>
        </div>
      </div>
    </section>
  )
}
