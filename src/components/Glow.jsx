import { config } from "../config.js"
import Icon from "./Icon.jsx"
import CtaButton from "./CtaButton.jsx"

export default function Glow() {
  const g = config.glow
  return (
    <section className="relative overflow-hidden py-20 lg:py-28 bg-[linear-gradient(135deg,#001a0d_0%,#003322_50%,#001a33_100%)]">
      {/* neon glow blobs */}
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_85%_90%,rgba(0,255,150,0.14),transparent_45%),radial-gradient(ellipse_at_15%_95%,rgba(0,200,255,0.12),transparent_45%)] lg:[background:radial-gradient(ellipse_at_30%_50%,rgba(0,255,150,0.18),transparent_50%),radial-gradient(ellipse_at_70%_50%,rgba(0,200,255,0.18),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-700 uppercase tracking-[0.2em] text-glow-green">
              {g.eyebrow}
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl lg:text-5xl text-white"
              style={{ textShadow: "0 0 30px rgba(0,255,150,0.4)" }}
            >
              {g.heading}
            </h2>
            <p className="mt-5 text-lg text-white/85 leading-relaxed">{g.text}</p>

            <ul className="mt-6 space-y-3">
              {g.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-white/90">
                  <Icon name="check" className="w-5 h-5 text-glow-green shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <CtaButton href={`#${config.cta.targetId}`} variant="glow" size="lg" className="mt-8">
              <Icon name="bolt" className="w-5 h-5" />
              {g.ctaLabel}
            </CtaButton>
          </div>

          <figure className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-sm mx-auto w-full border-2 border-glow-green/30 shadow-[0_20px_60px_rgba(0,255,150,0.25)]">
            <img src={g.image} alt="Glow in the dark foam party" loading="lazy" decoding="async" width="1050" height="1400" className="w-full h-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  )
}
