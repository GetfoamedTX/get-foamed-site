import { useEffect, useState } from "react"
import { config } from "../config.js"
import { useScrollSpy } from "../hooks/useScrollSpy.js"
import Icon from "./Icon.jsx"

const sectionIds = config.nav.map((n) => n.targetId)

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useScrollSpy(sectionIds)

  const phone = config.business.phone
  const telHref = phone ? `tel:${phone.replace(/[^0-9+]/g, "")}` : null

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-navy/95 backdrop-blur-md border-b border-accent-500/15 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_4px_30px_rgba(0,0,0,0.4)]" : ""
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-[68px] items-center justify-between gap-4">
          {/* Logo */}
          <a href="#hero" className="logo-hover flex items-center gap-2.5 shrink-0">
            <Logo />
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-6">
            {config.nav.map((item) => (
              <li key={item.targetId}>
                <a
                  href={`#${item.targetId}`}
                  className={`nav-link text-[0.92rem] font-600 text-white/80 hover:text-white transition-colors ${
                    activeId === item.targetId ? "is-active" : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            {phone && (
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 text-[0.95rem] font-700 text-white hover:text-accent-400 transition-colors"
                >
                  <Icon name="phone" className="w-4 h-4 text-accent-500" />
                  {phone}
                </a>
              </li>
            )}
            <li>
              <a
                href={`#${config.cta.targetId}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-display text-navy shadow-[0_4px_15px_rgba(240,165,0,0.35)] hover:bg-accent-600 hover:-translate-y-0.5 transition-all"
              >
                {config.cta.shortLabel}
              </a>
            </li>
          </ul>

          {/* Mobile: call + CTA + hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            {phone && (
              <a
                href={telHref}
                aria-label={`Call ${phone}`}
                className="grid place-items-center w-11 h-11 rounded-2xl text-accent-400 bg-accent-500/15 border border-accent-500/30"
              >
                <Icon name="phone" className="w-5 h-5" />
              </a>
            )}
            <a
              href={`#${config.cta.targetId}`}
              className="inline-flex items-center rounded-full bg-accent-500 px-4 py-2.5 text-sm font-display text-navy shadow-[0_4px_15px_rgba(240,165,0,0.35)]"
            >
              {config.cta.shortLabel}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid place-items-center w-11 h-11 rounded-2xl text-white bg-white/10 hover:bg-white/15 transition-colors"
            >
              <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-4 pb-4 pt-1 space-y-1 bg-navy-2 border-t border-accent-500/15">
          {phone && (
            <li>
              <a
                href={telHref}
                onClick={closeMenu}
                className="flex items-center gap-2.5 rounded-xl px-4 py-3 font-700 text-white bg-accent-500/12"
              >
                <Icon name="phone" className="w-4 h-4 text-accent-500" />
                Call {phone}
              </a>
            </li>
          )}
          {config.nav.map((item) => (
            <li key={item.targetId}>
              <a
                href={`#${item.targetId}`}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-3 font-600 transition-colors ${
                  activeId === item.targetId
                    ? "bg-white/10 text-accent-500"
                    : "text-white/85 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`#${config.cta.targetId}`}
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 font-display text-navy bg-accent-500 text-center mt-1"
            >
              {config.cta.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

/* Logo: uses config.business.logoUrl if set, else the GET FOAMED text mark */
function Logo() {
  const { logoUrl, name, shortName } = config.business
  if (logoUrl) {
    return <img src={logoUrl} alt={name} className="h-11 lg:h-14 w-auto drop-shadow-sm" />
  }
  return (
    <span className="flex items-center gap-2.5">
      <span className="font-display text-xl lg:text-[1.6rem] text-accent-500 tracking-wide leading-none">
        {shortName}
      </span>
      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent-500/15 border border-accent-500/40 px-2.5 py-1 text-[0.6rem] font-700 uppercase tracking-wider text-accent-500">
        <Icon name="star" className="w-3 h-3" />
        Veteran-Owned
      </span>
    </span>
  )
}
