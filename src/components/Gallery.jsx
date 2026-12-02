import { useEffect, useState, useCallback } from "react"
import { config } from "../config.js"
import Icon from "./Icon.jsx"
import SectionHeading from "./SectionHeading.jsx"

export default function Gallery() {
  const g = config.gallery
  const images = g.images
  const [openIdx, setOpenIdx] = useState(-1)
  const isOpen = openIdx >= 0

  const close = useCallback(() => setOpenIdx(-1), [])
  const next = useCallback(
    () => setOpenIdx((i) => (i + 1) % images.length),
    [images.length]
  )
  const prev = useCallback(
    () => setOpenIdx((i) => (i - 1 + images.length) % images.length),
    [images.length]
  )

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = "hidden"
    const onKey = (e) => {
      if (e.key === "Escape") close()
      else if (e.key === "ArrowRight") next()
      else if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen, close, next, prev])

  return (
    <section
      id="gallery"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-50 to-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={g.eyebrow} heading={g.heading} intro={g.intro} />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[200px] gap-3 sm:gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setOpenIdx(i)}
              className={`group relative overflow-hidden rounded-2xl ring-1 ring-brand-100 bg-brand-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300 ${
                img.tall ? "row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-75"
              />
              <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
                <Icon name="search" className="w-7 h-7 drop-shadow" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[2000] bg-black/95 flex items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur transition-colors"
          >
            <Icon name="close" className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous"
            className="absolute left-3 sm:left-6 grid place-items-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur transition-colors"
          >
            <Icon name="arrowLeft" className="w-6 h-6" />
          </button>
          <img
            src={images[openIdx].src}
            alt={images[openIdx].alt}
            className="max-h-[90vh] max-w-[95%] rounded-xl shadow-2xl object-contain"
          />
          <button
            type="button"
            onClick={next}
            aria-label="Next"
            className="absolute right-3 sm:right-6 grid place-items-center w-12 h-12 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur transition-colors"
          >
            <Icon name="arrowRight" className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  )
}
