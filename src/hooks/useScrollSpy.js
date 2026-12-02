import { useEffect, useState } from "react"

/* Tracks which section is currently in view and returns its id,
   so the nav can highlight the active section on scroll. */
export function useScrollSpy(ids, options) {
  const [activeId, setActiveId] = useState(ids[0] || "")

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry nearest the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      {
        // trigger when a section's upper-middle reaches the viewport
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0,
        ...options,
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, options])

  return activeId
}
