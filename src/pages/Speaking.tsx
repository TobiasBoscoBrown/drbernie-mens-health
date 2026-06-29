import { useState } from 'react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { Check, ArrowRight } from '../components/Icons'

const topics = [
  { title: 'Evidence-based men’s health', body: 'Cutting through hype and marketing to what the data actually supports.' },
  { title: 'Sexual medicine', body: 'Erectile dysfunction, Peyronie’s disease, and restoring function and confidence.' },
  { title: 'Testosterone & hormonal health', body: 'Who benefits, who doesn’t, and how to counsel patients responsibly.' },
  { title: 'Fertility preservation & survivorship', body: 'Protecting fertility and quality of life through cancer care and beyond.' },
]

const formats = [
  { title: 'Keynotes', body: 'Main-stage talks for medical, academic, and public audiences.' },
  { title: 'Panels & moderation', body: 'Expert panel participation and clinical discussion moderation.' },
  { title: 'CME & physician education', body: 'Accredited and grand-rounds education for clinicians.' },
  { title: 'Media & broadcast', body: 'Authoritative, plain-language commentary for press and TV.' },
]

export default function Speaking() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Seo
        title="Speaking — Dr. Helen Bernie, DO, MPH"
        description="Book Dr. Helen Bernie, a national men's health educator, for keynotes, panels, CME and physician education, and media on evidence-based men's health."
        path="/speaking"
      />
      <PageHeader
        eyebrow="Speaking & Education"
        title="A national voice for evidence-based men's health."
        intro="Dr. Bernie brings clinical authority and a clear, engaging delivery to stages, classrooms, and broadcasts — built for medical and general audiences alike."
      />

      <section className="bg-cream">
        <div className="container-x py-20">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Speaking topics</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">What she speaks on</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {topics.map((t, i) => (
              <div key={t.title} className="reveal flex gap-4 rounded-2xl border border-ink/10 bg-white p-6 transition-shadow hover:shadow-md" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-dark"><Check className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink-900">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-y border-ink/10 bg-cream-dark">
          <div className="container-x py-20">
            <div className="reveal max-w-2xl">
              <p className="eyebrow">Formats</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">How she can join your program</h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {formats.map((f, i) => (
                <div key={f.title} className="reveal rounded-2xl border border-ink/10 bg-white p-6" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="font-serif text-2xl font-semibold text-accent">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-ink-900">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Request form */}
        <div className="container-x py-20">
          <div className="reveal mx-auto max-w-3xl rounded-3xl border border-ink/10 bg-white p-8 shadow-sm sm:p-12">
            <div className="max-w-xl">
              <p className="eyebrow">Request a talk</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">Request Dr. Bernie to speak</h2>
              <p className="mt-3 text-ink/65">Share a few details about your event and her team will follow up.</p>
            </div>

            {sent ? (
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-accent/30 bg-accent/5 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-ink-900"><Check /></span>
                <div>
                  <p className="font-serif text-lg font-semibold text-ink-900">Request received</p>
                  <p className="text-sm text-ink/65">Thank you — this is a front-end demo, so nothing was sent. Her team would respond within a few business days.</p>
                </div>
              </div>
            ) : (
              <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                <div><label className="label" htmlFor="s-name">Your name</label><input id="s-name" required className="field" placeholder="Jane Doe" /></div>
                <div><label className="label" htmlFor="s-org">Organization</label><input id="s-org" required className="field" placeholder="Conference / Institution" /></div>
                <div><label className="label" htmlFor="s-email">Email</label><input id="s-email" type="email" required className="field" placeholder="you@org.com" /></div>
                <div><label className="label" htmlFor="s-date">Event date</label><input id="s-date" className="field" placeholder="Approx. date" /></div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="s-format">Format</label>
                  <select id="s-format" className="field" defaultValue="">
                    <option value="" disabled>Select a format</option>
                    <option>Keynote</option><option>Panel / Moderation</option>
                    <option>CME / Physician education</option><option>Media / Broadcast</option>
                  </select>
                </div>
                <div className="sm:col-span-2"><label className="label" htmlFor="s-msg">Details</label><textarea id="s-msg" rows={4} className="field resize-none" placeholder="Audience, topic interest, location…" /></div>
                <div className="sm:col-span-2"><button type="submit" className="btn-primary w-full sm:w-auto">Submit request <ArrowRight /></button></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
