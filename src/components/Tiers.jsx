import { config } from "../config.js"
import Icon from "./Icon.jsx"
import SectionHeading from "./SectionHeading.jsx"
import CtaButton from "./CtaButton.jsx"

/* Group size: capacity language only. Priced by the hour, never per kid. */
export default function Tiers() {
  const t = config.tiers
  return (
    <section id="tiers" className="relative py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} intro={t.intro} />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {t.items.map((item, i) => (
            <div
              key={i}
              className="rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100/70 border-2 border-transparent hover:border-brand-400 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(26,111,191,0.12)]"
            >
              <div className="mx-auto grid place-items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/25">
                <Icon name={item.icon} className="w-8 h-8" />
              </div>
              <div className="mt-4 font-display text-xl text-navy">{item.title}</div>
              <p className="mt-2 text-slate-600 leading-snug">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-slate-700 font-600 max-w-xl mx-auto">{t.ctaText}</p>
          <CtaButton href={`#${config.cta.targetId}`} size="lg" className="mt-5">
            <Icon name="chat" className="w-5 h-5" />
            {t.ctaLabel}
          </CtaButton>
        </div>
      </div>
    </section>
  )
}
