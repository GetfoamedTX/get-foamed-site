/* Reusable call-to-action button. Renders an anchor that smooth-scrolls
   to a section id (smooth scroll + nav offset handled in index.css). */

export default function CtaButton({
  href = "#booking",
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-display rounded-full transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/60"

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-8 py-4 text-lg",
  }

  const variants = {
    primary:
      "bg-accent-500 text-navy hover:bg-accent-600 cta-shadow hover:-translate-y-0.5",
    secondary:
      "bg-white text-brand-700 border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50",
    blue:
      "bg-brand-500 text-white hover:bg-brand-700 shadow-[0_10px_24px_-10px_rgba(26,111,191,0.6)] hover:-translate-y-0.5",
    outlineWhite:
      "bg-transparent text-white border-2 border-white/80 hover:bg-white hover:text-navy",
    glow:
      "text-navy hover:-translate-y-0.5 [background:linear-gradient(135deg,#00ff96,#00ccff)] shadow-[0_8px_30px_rgba(0,255,150,0.5)] hover:shadow-[0_12px_40px_rgba(0,255,150,0.7)]",
  }

  return (
    <a
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
