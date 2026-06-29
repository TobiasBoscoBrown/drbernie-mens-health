import { useState } from 'react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Newsletter from '../components/Newsletter'
import { Check, ArrowRight, Instagram, LinkedIn, XTwitter, YouTube } from '../components/Icons'

const categories = [
  { label: 'Media', desc: 'Interviews, TV, podcast, and press requests.' },
  { label: 'Speaking', desc: 'Keynotes, panels, CME, and physician education.' },
  { label: 'Partnerships', desc: 'Collaborations, advisory, and education projects.' },
]
const socials = [
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'LinkedIn', href: '#', Icon: LinkedIn },
  { label: 'X (Twitter)', href: '#', Icon: XTwitter },
  { label: 'YouTube', href: '#', Icon: YouTube },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [category, setCategory] = useState('Media')
  return (
    <>
      <Seo
        title="Contact — Dr. Helen Bernie, DO, MPH"
        description="Get in touch with Dr. Helen Bernie's team for media, speaking, and partnership inquiries. Subscribe to evidence-based men's health updates."
        path="/contact"
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        intro="Whether it's a media request, a speaking invitation, or a partnership idea, send a note and the right person will get back to you."
      />

      <section className="bg-cream">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: categories + socials */}
          <div className="space-y-8">
            <div className="reveal">
              <h2 className="font-serif text-2xl font-semibold text-ink-900">Inquiry categories</h2>
              <div className="mt-5 space-y-3">
                {categories.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setCategory(c.label)}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all ${category === c.label ? 'border-accent bg-white shadow-sm' : 'border-ink/10 bg-cream-dark hover:border-ink/25'}`}
                  >
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${category === c.label ? 'border-accent bg-accent text-ink-900' : 'border-ink/30'}`}>
                      {category === c.label && <Check className="h-3 w-3" />}
                    </span>
                    <span>
                      <span className="block font-semibold text-ink-900">{c.label}</span>
                      <span className="mt-0.5 block text-sm text-ink/60">{c.desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="reveal rounded-2xl border border-ink/10 bg-ink-900 p-7 text-cream">
              <h2 className="font-serif text-xl font-semibold">Follow along</h2>
              <p className="mt-1 text-sm text-cream/65">For more evidence-based men's health.</p>
              <div className="mt-5 flex gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/75 transition-colors hover:border-accent hover:text-accent">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink-900"><Check className="h-8 w-8" /></span>
                <h2 className="mt-6 font-serif text-2xl font-semibold text-ink-900">Message sent</h2>
                <p className="mt-2 max-w-sm text-ink/65">Thank you for reaching out. This is a front-end demo — no message was actually transmitted — but in production her team would reply soon.</p>
                <button onClick={() => setSent(false)} className="btn-secondary mt-7">Send another</button>
              </div>
            ) : (
              <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <div>
                  <label className="label" htmlFor="c-cat">Inquiry type</label>
                  <select id="c-cat" className="field" value={category} onChange={(e) => setCategory(e.target.value)}>
                    {categories.map((c) => <option key={c.label}>{c.label}</option>)}
                  </select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label className="label" htmlFor="c-name">Name</label><input id="c-name" required className="field" placeholder="Your name" /></div>
                  <div><label className="label" htmlFor="c-email">Email</label><input id="c-email" type="email" required className="field" placeholder="you@email.com" /></div>
                </div>
                <div><label className="label" htmlFor="c-subj">Subject</label><input id="c-subj" required className="field" placeholder="How can we help?" /></div>
                <div><label className="label" htmlFor="c-msg">Message</label><textarea id="c-msg" rows={5} required className="field resize-none" placeholder="Share the details…" /></div>
                <button type="submit" className="btn-primary w-full sm:w-auto">Send message <ArrowRight /></button>
                <p className="text-xs text-ink/45">Front-end demo — submitting shows a success state; no data is stored or sent.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
