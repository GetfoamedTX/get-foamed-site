import { config } from "../config.js"
import Icon from "./Icon.jsx"

export default function SocialProof() {
  return (
    <section className="relative z-10 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="rounded-3xl bg-white ring-1 ring-brand-100 shadow-[0_18px_40px_-24px_rgba(13,74,138,0.35)] px-4 py-5 sm:px-8 sm:py-6">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5">
            {config.socialProof.map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-3 md:justify-center md:border-l md:first:border-l-0 border-brand-100 md:px-2"
              >
                <span className="grid place-items-center w-11 h-11 shrink-0 rounded-2xl bg-accent-500/12 text-accent-600">
                  <Icon name={item.icon} className="w-6 h-6" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-slate-800 leading-tight text-[15px]">
                    {item.title}
                  </span>
                  <span className="block text-xs text-slate-500 leading-tight">
                    {item.subtitle}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
