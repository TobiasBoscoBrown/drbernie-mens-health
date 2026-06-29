import { useState } from 'react'
import { Check, ArrowRight } from './Icons'

export default function Newsletter({ variant = 'band' }: { variant?: 'band' | 'inline' }) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setDone(true)
  }

  if (variant === 'inline') {
    return (
      <div>
        {done ? (
          <p className="flex items-center gap-2 text-sm font-medium text-ink"><Check className="h-5 w-5 text-accent-dark" /> You're on the list. Thank you.</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="nl-inline" className="sr-only">Email address</label>
            <input id="nl-inline" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="field" />
            <button type="submit" className="btn-primary shrink-0">Subscribe <ArrowRight /></button>
          </form>
        )}
      </div>
    )
  }

  return (
    <section className="bg-ink-900" aria-labelledby="newsletter-heading">
      <div className="container-x py-20">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-accent-light">The Briefing</p>
          <h2 id="newsletter-heading" className="mt-3 font-serif text-3xl font-semibold text-cream sm:text-4xl">
            Evidence-based men's health, in your inbox
          </h2>
          <p className="mt-4 text-cream/65">
            Clear, science-backed perspectives on men's health — written for patients, clinicians, and the curious. No hype, no fear-mongering.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            {done ? (
              <p className="flex items-center justify-center gap-2 font-medium text-accent-light"><Check /> You're subscribed. Welcome aboard.</p>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="nl-band" className="sr-only">Email address</label>
                <input id="nl-band" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com"
                  className="w-full rounded-full border border-cream/20 bg-cream/5 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40" />
                <button type="submit" className="btn-primary shrink-0">Subscribe <ArrowRight /></button>
              </form>
            )}
            <p className="mt-3 text-xs text-cream/40">Front-end demo — no email is stored or sent.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
