import { config } from "../config.js"
import Icon from "./Icon.jsx"
import CtaButton from "./CtaButton.jsx"

export default function About() {
  const a = config.about
  return (
    <section id="what-is" className="relative py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <span className="inline-block rounded-full bg-accent-500/12 px-3.5 py-1 text-sm font-700 uppercase tracking-wider text-accent-600">
              {a.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] text-navy">
              {a.headingLine1}
              <br />
              {a.headingLine2}
            </h2>
            {a.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 text-lg text-slate-600 leading-relaxed">
                {p}
              </p>
            ))}
            <CtaButton href={`#${config.cta.targetId}`} size="lg" className="mt-7">
              <Icon name="bolt" className="w-5 h-5" />
              {a.ctaLabel}
            </CtaButton>
          </div>

          {/* Photo collage */}
          <div className="relative h-[360px] sm:h-[460px] max-w-lg mx-auto w-full">
            <figure className="absolute top-0 left-0 w-[64%] h-[70%] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(13,74,138,0.18)] -rotate-3 ring-4 ring-white">
              <img src={a.image1} alt="Child enjoying a foam party" loading="lazy" decoding="async" width="900" height="1200" className="w-full h-full object-cover" />
            </figure>
            <figure className="absolute bottom-0 right-0 w-[60%] h-[62%] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(13,74,138,0.18)] rotate-3 ring-4 ring-white">
              <img src={a.image2} alt="Kids playing in the foam" loading="lazy" decoding="async" width="900" height="1200" className="w-full h-full object-cover" />
            </figure>
          </div>
        </div>

        {/* Benefit cards */}
        <div className="mt-16 lg:mt-20 grid gap-6 sm:gap-7 md:grid-cols-3">
          {a.benefits.map((b, i) => (
            <article key={i} className="foam-card p-7 lg:p-8">
              <span className="foam-bubbles-deco">
                <span className="w-2.5 h-2.5" />
                <span className="w-4 h-4" />
                <span className="w-2 h-2" />
              </span>
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                <Icon name={b.icon} className="w-7 h-7" />
              </span>
              <h3 className="mt-5 text-xl text-navy">{b.title}</h3>
              <p className="mt-2.5 text-slate-600 leading-relaxed">{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
