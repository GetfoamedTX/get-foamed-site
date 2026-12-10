import { config } from "../config.js"
import Icon from "./Icon.jsx"

export default function Footer() {
  const b = config.business
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-navy text-white/70">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 text-center">
        {b.logoUrl ? (
          <img src={b.logoUrl} alt={b.name} className="h-24 sm:h-28 w-auto mx-auto" />
        ) : (
          <div className="font-display text-3xl text-accent-500 tracking-wide">{b.shortName}</div>
        )}

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent-500/12 border border-accent-500/35 px-4 py-1.5 text-sm font-700 text-accent-500">
          <Icon name="star" className="w-3.5 h-3.5" />
          Veteran-Owned Business
        </div>

        <p className="mt-6 text-white/85">Serving {b.serviceAreaShort}</p>


        <a
          href={`mailto:${b.email}`}
          className="mt-6 inline-flex items-center gap-2 text-accent-500 hover:underline"
        >
          <Icon name="mail" className="w-4 h-4" />
          {b.email}
        </a>

        {b.phone && (
          <div className="mt-2">
            <a
              href={`tel:${b.phone.replace(/[^0-9+]/g, "")}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-accent-500 transition-colors"
            >
              <Icon name="phone" className="w-4 h-4" />
              {b.phone}
            </a>
          </div>
        )}

        <p className="mt-6 text-sm text-white/50 italic">{config.footer.blurb}</p>

        {(b.facebookUrl || b.instagramUrl || b.tiktokUrl) && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {b.facebookUrl && (
              <a
                href={b.facebookUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3 font-display text-white text-sm hover:-translate-y-0.5 transition-transform bg-[#1877f2] shadow-[0_4px_15px_rgba(24,119,242,0.4)]"
              >
                <Icon name="facebook" className="w-4.5 h-4.5" />
                Follow Us On Facebook
              </a>
            )}
            {b.instagramUrl && (
              <a
                href={b.instagramUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3 font-display text-white text-sm hover:-translate-y-0.5 transition-transform bg-[#d62976] shadow-[0_4px_15px_rgba(214,41,118,0.4)]"
              >
                <Icon name="camera" className="w-4.5 h-4.5" />
                Follow Us On Instagram
              </a>
            )}
            {b.tiktokUrl && (
              <a
                href={b.tiktokUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2.5 rounded-full px-7 py-3 font-display text-white text-sm hover:-translate-y-0.5 transition-transform bg-[#111111] ring-1 ring-white/20 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
              >
                <Icon name="music" className="w-4.5 h-4.5" />
                Follow Us On TikTok
              </a>
            )}
          </div>
        )}

        <div className="mt-10 mx-auto max-w-xl h-px bg-white/10" />
        <p className="mt-6 text-xs text-white/40">
          © {year} {config.footer.copyrightName}. All Rights Reserved.
        </p>
        <p className="mt-3 mx-auto max-w-xl text-xs leading-relaxed text-white/50">
          Privacy: this site uses the Meta Pixel to see which ads bring visitors and booking requests. Meta may set cookies and collect browsing data. Booking form details go only to us and are never sold. You can limit ad tracking in your Facebook ad settings or by blocking cookies in your browser.{" "}
          <a href="/privacy/" className="underline hover:text-white">Read our privacy policy</a>. <a href="/faq/" className="underline hover:text-white">Foam party FAQ</a>. <a href="/what-is-a-foam-party/" className="underline hover:text-white">What is a foam party?</a> Foam parties in <a href="/porter/" className="underline hover:text-white">Porter</a>, <a href="/kingwood/" className="underline hover:text-white">Kingwood</a>, <a href="/humble/" className="underline hover:text-white">Humble</a>, <a href="/atascocita/" className="underline hover:text-white">Atascocita</a>, <a href="/spring/" className="underline hover:text-white">Spring</a>, and <a href="/conroe/" className="underline hover:text-white">Conroe</a>. <a href="/school-daycare-church/" className="underline hover:text-white">School, daycare, and church foam parties</a>.
        </p>
      </div>
    </footer>
  )
}
