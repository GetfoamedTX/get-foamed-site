import { config } from "../config.js"
import { Bubbles, FoamMound } from "./Foam.jsx"
import CtaButton from "./CtaButton.jsx"
import Icon from "./Icon.jsx"

export default function Hero() {
  const h = config.hero
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-20 lg:pt-28 pb-40 lg:pb-48"
    >
      <div className="pointer-events-none hidden lg:block absolute -top-16 -left-16 w-72 h-72 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none hidden lg:block absolute top-10 -right-20 w-80 h-80 rounded-full bg-accent-200/30 blur-3xl" />

      <Bubbles count={18} riseHeight={640} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          {/* Photo — first on mobile (above the fold), right on desktop */}
          <div className="order-1 lg:order-2">
            <HeroMedia />
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-500/12 ring-1 ring-accent-500/40 px-4 py-1.5 text-sm font-700 uppercase tracking-wider text-accent-600">
              <Icon name="star" className="w-4 h-4" />
              {h.eyebrow}
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl text-navy leading-[1.05]">
              {h.headlinePre}
              <span className="text-accent-500">{h.headlineHighlight}</span>
              {h.headlinePost}
            </h1>

            <p className="mt-5 text-xl sm:text-2xl text-brand-700 font-600">{h.subhead}</p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <CtaButton href={`#${config.cta.targetId}`} size="lg" className="w-full sm:w-auto">
                <Icon name="calendar" className="w-5 h-5" />
                {h.primaryCtaLabel}
              </CtaButton>
              <CtaButton
                href={`#${h.secondaryTargetId}`}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {h.secondaryCtaLabel}
              </CtaButton>
            </div>

            {/* Stats */}
            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-9 gap-y-4">
              {h.stats.map((s, i) => (
                <div key={i} className="text-center">
                  <div className="font-display text-2xl sm:text-3xl text-accent-500 leading-none">
                    {s.num}
                  </div>
                  <div className="mt-1 text-xs font-600 uppercase tracking-wider text-slate-500">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <FoamMound blobs={44} />
    </section>
  )
}

function HeroMedia() {
  const { videoUrl, posterUrl, image } = config.hero

  return (
    <div className="relative rounded-[2rem] p-2 bg-white/70 ring-1 ring-brand-100 shadow-[0_30px_60px_-25px_rgba(13,74,138,0.45)] max-w-md mx-auto lg:max-w-none">
      <div className="relative overflow-hidden rounded-[1.6rem] aspect-[4/5] bg-gradient-to-br from-brand-100 via-brand-50 to-white">
        {videoUrl ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={videoUrl}
            poster={posterUrl || undefined}
            controls
            playsInline
            preload="metadata"
          />
        ) : image ? (
          <img
            src={image}
            alt="A kid beaming in a mountain of Get Foamed foam"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width="1050"
            height="1400"
            className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-center px-6">
            <div>
              <div className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-white text-brand-600 shadow-lg">
                <Icon name="play" className="w-9 h-9 translate-x-0.5" filled />
              </div>
              <p className="mt-4 font-display text-brand-800 text-lg">Your foam video goes here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
