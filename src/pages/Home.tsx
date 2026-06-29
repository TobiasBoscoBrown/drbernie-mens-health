import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Newsletter from '../components/Newsletter'
import { ArrowRight } from '../components/Icons'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Person', 'Physician'],
  name: 'Helen L. Bernie',
  honorificPrefix: 'Dr.',
  honorificSuffix: 'DO, MPH',
  jobTitle: 'Assistant Professor of Urology; Director, Male Sexual & Reproductive Medicine Program',
  description:
    'Board-certified, fellowship-trained urologist specializing in men’s health and a national educator advancing evidence-based men’s health.',
  medicalSpecialty: 'Urology',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Indiana University' },
  worksFor: { '@type': 'MedicalOrganization', name: 'Indiana University Health' },
  award: 'AUA Young Urologist of the Year (2024)',
  knowsAbout: [
    'Men’s sexual health', 'Low testosterone', 'Peyronie’s disease',
    'Fertility preservation', 'Penile implants', 'Cancer survivorship',
  ],
  url: 'https://drhelenbernie.com',
  sameAs: [
    'https://instagram.com/', 'https://linkedin.com/', 'https://twitter.com/', 'https://youtube.com/',
  ],
}

const credibility = ['Indiana University', 'AUA Young Urologist of the Year · 2024', 'AUA Guideline Author']

const pillars = [
  { tag: 'Educate', title: 'Translate the evidence', body: 'Turning the latest urology research into clear, trustworthy guidance for patients and the public — no hype, no fear.' },
  { tag: 'Speak', title: 'Move the conversation', body: 'Keynotes, panels, and physician education that bring men’s health out of the shadows and onto the main stage.' },
  { tag: 'Research', title: 'Advance the field', body: 'Active research and guideline authorship across sexual medicine, testosterone, Peyronie’s disease, and survivorship.' },
]

const featured = ['Urology Times', 'BackTable Urology Podcast', 'Jackson Hole Seminars', 'AUA 2025']

export default function Home() {
  return (
    <>
      <Seo
        title="Dr. Helen Bernie, DO, MPH — Men's Health Educator"
        description="Board-certified, fellowship-trained urologist and national educator advancing evidence-based men's health education. Watch her media, or book her to speak."
        path="/"
        og
        jsonLd={personJsonLd}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink-900 text-cream">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-accent/15 blur-[120px]" />
          <div className="absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-ink-600/40 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #FBFAF7 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        </div>

        <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-[1.25fr_0.75fr] lg:py-32">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-xs font-medium tracking-wide text-cream/80">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Board-Certified Urologist · Men's Health Educator
            </span>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl md:text-7xl">
              Dr. Helen<br /><span className="text-accent">Bernie</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75 sm:text-xl">
              Making men's health clear, credible, and stigma-free — translating real urology evidence into education people can actually use.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/media" className="btn-primary">Watch / Media <ArrowRight /></Link>
              <Link to="/speaking" className="btn-ghost-light">Book a Speaking Engagement</Link>
            </div>
          </div>

          <div className="animate-fadeIn lg:justify-self-end">
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full border border-cream/15 bg-gradient-to-br from-ink-700 to-ink-900 shadow-2xl sm:h-80 sm:w-80">
              <div className="absolute inset-3 rounded-full border border-accent/30" />
              <div className="absolute inset-6 rounded-full border border-cream/10" />
              <span className="font-serif text-7xl font-semibold text-accent sm:text-8xl">HB</span>
            </div>
          </div>
        </div>

        {/* credibility strip */}
        <div className="relative border-t border-cream/10 bg-ink-900/60">
          <div className="container-x flex flex-col items-center justify-center gap-x-10 gap-y-3 py-6 text-center text-sm text-cream/70 sm:flex-row sm:flex-wrap">
            {credibility.map((c, i) => (
              <span key={c} className="flex items-center gap-3">
                {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-accent sm:inline-block" />}
                <span className="font-medium">{c}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="bg-cream" aria-labelledby="whatido">
        <div className="container-x py-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">What I do</p>
            <h2 id="whatido" className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
              A national platform for men's health, built on evidence
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.tag} className="reveal group rounded-2xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 font-serif text-lg font-semibold text-accent">{i + 1}</span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">{p.tag}</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink-900">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED IN */}
      <section className="border-y border-ink/10 bg-cream-dark" aria-labelledby="featured">
        <div className="container-x py-16">
          <p id="featured" className="reveal text-center text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
            Featured in &amp; appeared on
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {featured.map((f) => (
              <span key={f} className="font-serif text-xl font-medium text-ink/70 transition-colors hover:text-ink-900 sm:text-2xl">{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION TEASER */}
      <section className="bg-cream">
        <div className="container-x grid items-center gap-10 py-24 lg:grid-cols-[1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow">The mission</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-ink-900 sm:text-4xl">
              Every man deserves answers he can trust — and the science to back them up.
            </h2>
            <p className="mt-5 leading-relaxed text-ink/70">
              From low testosterone to Peyronie's disease, fertility, and cancer survivorship, too much of men's health is shaped by silence and marketing. Dr. Bernie's work replaces both with clarity grounded in current evidence and clinical guidelines.
            </p>
            <Link to="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-accent-dark transition-colors hover:text-ink-900">
              Read her story <ArrowRight />
            </Link>
          </div>
          <div className="reveal rounded-2xl border border-ink/10 bg-white p-8 shadow-sm sm:p-10">
            <dl className="grid grid-cols-2 gap-8">
              {[['2024','AUA Young Urologist of the Year'],['Author','AUA ED & Peyronie’s Guidelines'],['Director','IU Male Sexual & Reproductive Medicine'],['National','Speaker & Educator']].map(([k, v]) => (
                <div key={v}>
                  <dt className="font-serif text-3xl font-semibold text-ink-900">{k}</dt>
                  <dd className="mt-1 text-sm leading-snug text-ink/60">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
