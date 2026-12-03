/* Consistent eyebrow + heading + optional intro block for each section. */
export default function SectionHeading({ eyebrow, heading, intro, center = true, className = "" }) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-2xl ${className}`}>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-navy leading-tight">
        {heading}
      </h2>
      {intro && <p className="mt-4 text-lg text-slate-600 leading-relaxed">{intro}</p>}
    </div>
  )
}
