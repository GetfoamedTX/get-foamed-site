import { useMemo } from "react"

/* ------------------------------------------------------------------
   Bubbles — lively bubbles that rise, wobble side-to-side, grow,
   and fade/pop near the top. Counts/spread are deterministic per
   mount (seeded) so layout is stable but varied.
   ------------------------------------------------------------------ */
export function Bubbles({ count = 18, riseHeight = 560, className = "" }) {
  const bubbles = useMemo(() => {
    const items = []
    for (let i = 0; i < count; i++) {
      const size = rand(10, 46) // px
      items.push({
        id: i,
        size,
        left: rand(2, 96), // % across
        duration: rand(7, 15), // s — slower = calmer
        delay: -rand(0, 14), // negative so the field is full immediately
        rise: riseHeight + rand(-60, 80),
        alt: i % 2 === 0,
      })
    }
    return items
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, riseHeight])

  return (
    <div className={`bubbles ${className}`} aria-hidden="true">
      {bubbles.map((b) => (
        <span
          key={b.id}
          className={`bubble ${b.alt ? "alt" : ""}`}
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            "--rise": `${b.rise}px`,
          }}
        />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------
   FoamMound — a cluster of overlapping circles mounded like real
   foam along the bottom, gently breathing/bubbling. Higher in the
   middle, tapering at the edges.
   ------------------------------------------------------------------ */
export function FoamMound({ blobs = 40 }) {
  const items = useMemo(() => {
    const arr = []
    for (let i = 0; i < blobs; i++) {
      const t = i / (blobs - 1) // 0..1 across the width
      // mound profile: taller in the middle (sine), with a little jitter
      const mound = Math.sin(t * Math.PI)
      const size = 36 + mound * 70 + rand(-10, 14)
      const lift = mound * 30 + rand(-8, 10) // how high the blob sits
      arr.push({
        id: i,
        size: Math.max(28, size),
        left: t * 100,
        bottom: Math.max(-6, lift),
        dur: rand(3.4, 6), // breathing speed
        delay: -rand(0, 6),
      })
    }
    return arr
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blobs])

  return (
    <div className="foam-mound" aria-hidden="true">
      {items.map((b) => (
        <span
          key={b.id}
          className="foam-blob"
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            left: `${b.left}%`,
            bottom: `${b.bottom}px`,
            marginLeft: `${-b.size / 2}px`,
            "--dur": `${b.dur}s`,
            "--delay": `${b.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* small inclusive random helper */
function rand(min, max) {
  return Math.random() * (max - min) + min
}
