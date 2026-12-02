import { useState } from "react"
import { config } from "../config.js"
import Icon from "./Icon.jsx"
import { Bubbles } from "./Foam.jsx"

function encode(data) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&")
}

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Full name", required: true, full: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "(832) 555-1234", autoComplete: "tel" },
  { name: "date", label: "Preferred Date", type: "date", required: true },
  { name: "time", label: "Preferred Time", type: "time" },
  { name: "party-type", label: "Party Type", type: "select", required: true, full: true },
  { name: "guests", label: "Number of Guests", type: "number", placeholder: "e.g. 25", min: 1 },
  { name: "city", label: "Event City", type: "text", placeholder: "e.g. Conroe" },
]

export default function BookingForm() {
  const b = config.booking
  const [status, setStatus] = useState("idle")
  const [values, setValues] = useState({})

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("submitting")
    const form = e.target
    const data = { "form-name": b.formName, "bot-field": form["bot-field"]?.value || "" }
    FIELDS.forEach((f) => (data[f.name] = values[f.name] || ""))
    data.message = values.message || ""

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      })
      if (res.ok || import.meta.env.DEV) setStatus("success")
      else setStatus("error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section
      id="booking"
      className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-brand-700 via-navy-2 to-navy scroll-mt-20"
    >
      <Bubbles count={16} riseHeight={560} className="on-dark opacity-50" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <span className="inline-block rounded-full bg-accent-500/20 px-3.5 py-1 text-sm font-700 uppercase tracking-wider text-accent-300">
            {b.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">{b.heading}</h2>
          <p className="mt-4 text-lg text-white/85 max-w-xl mx-auto">{b.intro}</p>
        </div>

        <div className="mt-10 rounded-[2rem] bg-white p-6 sm:p-8 lg:p-10 shadow-2xl">
          {status === "success" ? (
            <SuccessMessage heading={b.successHeading} text={b.successText} />
          ) : (
            <form
              name={b.formName}
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value={b.formName} />
              <p className="hidden">
                <label>
                  Don’t fill this out if you’re human: <input name="bot-field" />
                </label>
              </p>

              <div className="text-center mb-7">
                <h3 className="font-display text-2xl text-navy">{b.formHeading}</h3>
                <p className="mt-1.5 text-slate-500">{b.formSub}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {FIELDS.map((f) => (
                  <Field
                    key={f.name}
                    field={f}
                    value={values[f.name] || ""}
                    onChange={onChange}
                    partyTypes={config.booking.partyTypes}
                  />
                ))}
                <div className="sm:col-span-2">
                  <Label htmlFor="message">Tell us about your event</Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={values.message || ""}
                    onChange={onChange}
                    placeholder="Anything we should know? Theme, special requests, questions…"
                    className={inputClass}
                  />
                </div>
              </div>

              {status === "error" && (
                <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-600 text-red-600">
                  Something went wrong sending your request. Please email{" "}
                  <a href={`mailto:${config.business.email}`} className="underline">
                    {config.business.email}
                  </a>{" "}
                  and we’ll get right back to you.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 inline-flex items-center justify-center gap-2 w-full rounded-full bg-accent-500 px-8 py-4 text-lg font-display text-navy cta-shadow transition-all duration-200 hover:bg-accent-600 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-300/60"
              >
                {status === "submitting" ? "Sending…" : b.submitLabel}
                {status !== "submitting" && <Icon name="bolt" className="w-5 h-5" />}
              </button>

              <p className="mt-4 text-center text-sm text-slate-400 italic">{b.note}</p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {b.perks.map((perk, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl bg-brand-50 border border-brand-100 px-4 py-3"
                  >
                    <span className="grid place-items-center w-9 h-9 shrink-0 rounded-lg bg-accent-500/15 text-accent-600">
                      <Icon name={perk.icon} className="w-4.5 h-4.5" />
                    </span>
                    <span className="text-xs font-700 text-navy leading-tight">{perk.text}</span>
                  </div>
                ))}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const inputClass =
  "w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-accent-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent-100 transition"

function Label({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs font-700 uppercase tracking-wide text-brand-600 mb-1.5">
      {children}
    </label>
  )
}

function Field({ field, value, onChange, partyTypes }) {
  return (
    <div className={field.full ? "sm:col-span-2" : ""}>
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-accent-600"> *</span>}
      </Label>
      {field.type === "select" ? (
        <select
          id={field.name}
          name={field.name}
          required={field.required}
          value={value}
          onChange={onChange}
          className={inputClass}
        >
          <option value="">Select event type…</option>
          {partyTypes.map((pt) => (
            <option key={pt} value={pt}>
              {pt}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={field.name}
          name={field.name}
          type={field.type}
          required={field.required}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          min={field.min}
          value={value}
          onChange={onChange}
          className={inputClass}
        />
      )}
    </div>
  )
}

function SuccessMessage({ heading, text }) {
  return (
    <div className="text-center py-8">
      <span className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-accent-500/15 text-accent-600">
        <Icon name="check" className="w-10 h-10" />
      </span>
      <h3 className="mt-5 font-display text-2xl text-navy">{heading}</h3>
      <p className="mt-3 text-slate-600 max-w-md mx-auto">{text}</p>
    </div>
  )
}
