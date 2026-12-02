import { config } from "../config.js"
import Icon from "./Icon.jsx"
import SectionHeading from "./SectionHeading.jsx"
import CtaButton from "./CtaButton.jsx"

export default function Packages() {
  const p = config.packages
  return (
    <section
      id="packages"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-50 to-brand-100/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={p.eyebrow} heading={p.heading} intro={p.intro} />

        <div className="mt-14 grid gap-7 md:grid-cols-2 max-w-4xl mx-auto items-stretch">
          {p.plans.map((plan, i) => (
            <article
              key={i}
              className={`foam-card flex flex-col overflow-hidden !rounded-[1.75rem] ${
                plan.popular ? "ring-2 ring-accent-500" : ""
              }`}
            >
              {/* Photo header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={plan.image}
                  alt={plan.name}
                  loading="eager"
                  decoding="async"
                  width="900"
                  height="1200"
                  className="w-full h-full object-cover object-[center_32%]"
                />
                {plan.popular && (
                  <span className="absolute top-4 right-4 rounded-full bg-accent-500 px-3 py-1 text-[0.65rem] font-800 uppercase tracking-wider text-navy shadow">
                    Most Popular
                  </span>
                )}
                <div className={`absolute inset-0 ${plan.popular ? "bg-gradient-to-t from-brand-900/30 to-transparent" : "bg-gradient-to-t from-navy/30 to-transparent"}`} />
              </div>

              {/* Price band */}
              <div
                className={`px-7 py-6 text-center text-white ${
                  plan.popular
                    ? "bg-gradient-to-br from-brand-500 to-brand-700"
                    : "bg-gradient-to-br from-navy-2 to-navy"
                }`}
              >
                <div className="font-display text-2xl tracking-wide">{plan.name}</div>
                <div className="mt-2 font-display text-4xl leading-none">{plan.price}</div>
                <div className="mt-2 text-xs uppercase tracking-wider opacity-90">{plan.priceLabel}</div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-7">
                <div className="text-xs font-700 uppercase tracking-wider text-brand-600">Best For</div>
                <p className="mt-1.5 text-slate-700 leading-snug">{plan.bestFor}</p>

                <div className="mt-5 text-xs font-700 uppercase tracking-wider text-brand-600">
                  {plan.includesLabel}
                </div>
                <ul className="mt-3 space-y-2.5 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-slate-700">
                      <span className="mt-0.5 grid place-items-center w-5 h-5 shrink-0 rounded-full bg-accent-500/15 text-accent-600">
                        <Icon name="check" className="w-3.5 h-3.5" />
                      </span>
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                <CtaButton
                  href={`#${config.cta.targetId}`}
                  variant={plan.ctaVariant === "secondary" ? "blue" : "primary"}
                  className="mt-7 w-full"
                >
                  <Icon name={plan.ctaVariant === "secondary" ? "chat" : "calendar"} className="w-5 h-5" />
                  {plan.ctaLabel}
                </CtaButton>
              </div>
            </article>
          ))}
        </div>

        {/* Info pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3.5">
          {p.infoPills.map((pill, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-2 rounded-full bg-white border-2 border-brand-200 px-5 py-3 text-sm font-600 text-brand-700 shadow-[0_4px_15px_rgba(26,111,191,0.08)]"
            >
              <Icon name={pill.icon} className="w-4 h-4 text-accent-500" />
              {pill.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
