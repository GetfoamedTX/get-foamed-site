import { useEffect, useState } from "react"
import { config } from "../config.js"
import Icon from "./Icon.jsx"

/* Conversion helper: a persistent CTA bar on phones that appears after the
   user scrolls past the hero, and hides once the booking form is in view. */
export default function StickyMobileCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 600
      const form = document.getElementById(config.cta.targetId)
      const nearForm = form && form.getBoundingClientRect().top < window.innerHeight * 0.9
      setShow(past && !nearForm)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!show) return null

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] animate-pop-up">
      <a
        href={`#${config.cta.targetId}`}
        className="flex items-center justify-center gap-2 w-full rounded-full bg-accent-500 px-6 py-3 font-display text-navy text-base shadow-[0_-2px_24px_-4px_rgba(240,165,0,0.7)] active:scale-[0.98] transition-transform"
      >
        <Icon name="calendar" className="w-5 h-5" />
        {config.cta.label}
      </a>
    </div>
  )
}
