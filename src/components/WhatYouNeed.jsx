import { config } from "../config.js"
import Icon from "./Icon.jsx"

export default function WhatYouNeed() {
  const h = config.how
  return (
    <section
      id="how"
      className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-brand-500 to-brand-700"
    >
      <div className="pointer-events-none absolute inset-0 hidden md:block [background:radial-gradient(circle_at_10%_20%,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(255,255,255,0.06),transparent_30%)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-accent-500/20 px-3.5 py-1 text-sm font-700 uppercase tracking-wider text-accent-300">
            {h.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-tight">
            {h.headingLine1}
            <br />
            {h.headingLine2}
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {h.items.map((item, i) => (
            <div
              key={i}
              className="relative z-10 rounded-3xl bg-brand-800/60 md:bg-white/8 md:backdrop-blur-md border border-white/15 p-7 sm:p-9 text-center text-white transition-all duration-300 hover:bg-white/12 hover:-translate-y-1.5"
            >
              <div className="mx-auto grid place-items-center w-20 h-20 rounded-3xl bg-accent-500 text-navy shadow-[0_8px_25px_rgba(240,165,0,0.4)]">
                <Icon name={item.icon} className="w-9 h-9" />
              </div>
              <h3 className="mt-6 text-2xl tracking-wide text-white">{item.title}</h3>
              <p className="mt-3 text-white/85 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
