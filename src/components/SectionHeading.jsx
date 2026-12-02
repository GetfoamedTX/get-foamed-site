/* Consistent eyebrow + heading + optional intro block for each section. */
export default function SectionHeading({ eyebrow, heading, intro, center = true, className = "" }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-accent-500/12 px-3.5 py-1 text-sm font-700 uppercase tracking-wider text-accent-600">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-navy leading-tight">
        {heading}
      </h2>
      {intro && <p className="mt-4 text-lg text-slate-600 leading-relaxed">{intro}</p>}
    </div>
  )
}
