import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { Check, ArrowRight } from '../components/Icons'

const focusAreas = [
  'Men’s sexual health', 'Low testosterone', 'Peyronie’s disease',
  'Fertility preservation', 'Penile implants', 'Cancer survivorship',
]
const credentials = [
  'Doctor of Osteopathic Medicine (DO)', 'Master of Public Health (MPH)',
  'Board-certified urologist', 'Fellowship-trained in men’s health',
  'Assistant Professor of Urology, Indiana University',
  'Director, Male Sexual & Reproductive Medicine Program (IU Health)',
]

export default function About() {
  return (
    <>
      <Seo
        title="About — Dr. Helen Bernie, DO, MPH"
        description="Dr. Helen Bernie is a board-certified, fellowship-trained urologist, Assistant Professor at Indiana University, AUA guideline author, and 2024 AUA Young Urologist of the Year."
        path="/about"
      />
      <PageHeader
        eyebrow="About Dr. Bernie"
        title="A urologist on a mission to make men's health make sense."
        intro="Board-certified, fellowship-trained, and nationally recognized — Dr. Helen Bernie pairs frontline clinical expertise with a public platform built entirely on evidence."
      />

      <section className="bg-cream">
        <div className="container-x grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
          {/* Bio */}
          <div className="reveal max-w-2xl space-y-5 text-[17px] leading-relaxed text-ink/80">
            <p>
              <strong className="text-ink-900">Dr. Helen L. Bernie, DO, MPH</strong>, is a board-certified, fellowship-trained urologist who has built her career at the intersection of clinical medicine, public health, and education. She serves as an <strong className="text-ink-900">Assistant Professor of Urology</strong> and <strong className="text-ink-900">Director of the Male Sexual &amp; Reproductive Medicine Program at Indiana University (IU Health)</strong>, where she cares for men navigating some of the most under-discussed conditions in medicine.
            </p>
            <p>
              Her clinical and research focus spans men's sexual health, low testosterone, Peyronie's disease, fertility preservation, penile implants, and cancer survivorship. As a member of the American Urological Association (AUA) guideline committee for <strong className="text-ink-900">Erectile Dysfunction and Peyronie's Disease</strong>, she helps author the standards that shape how these conditions are treated nationwide.
            </p>
            <p>
              In 2024, the AUA named her <strong className="text-ink-900">Young Urologist of the Year</strong> — recognition of both her clinical contributions and her growing role as a national voice in the field. She is an active researcher and a sought-after speaker and educator, with appearances spanning <em>Urology Times</em>, the <em>BackTable Urology Podcast</em>, Jackson Hole Seminars, and AUA national programming.
            </p>
            <p>
              Today, Dr. Bernie is channeling that expertise into a national platform for evidence-based men's health education — meeting patients, clinicians, and the public where they are, and replacing stigma and marketing with science they can trust.
            </p>

            <blockquote className="reveal mt-10 rounded-2xl border-l-4 border-accent bg-white p-8 shadow-sm">
              <p className="font-serif text-xl font-medium leading-relaxed text-ink-900 sm:text-2xl">
                "My mission is simple: give men — and the people who care about them — honest, evidence-based answers about their health, free of shame and free of spin."
              </p>
              <footer className="mt-4 text-sm font-semibold uppercase tracking-wider text-accent-dark">— Dr. Helen Bernie</footer>
            </blockquote>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="reveal rounded-2xl border border-ink/10 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-ink-900">Focus areas</h2>
              <ul className="mt-4 space-y-3">
                {focusAreas.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ink/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal rounded-2xl border border-ink/10 bg-ink-900 p-7 text-cream shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-cream">Credentials</h2>
              <ul className="mt-4 space-y-3">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-cream/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal rounded-2xl border border-accent/30 bg-accent/5 p-7">
              <h2 className="font-serif text-lg font-semibold text-ink-900">Invite Dr. Bernie</h2>
              <p className="mt-2 text-sm text-ink/70">Available for keynotes, panels, physician education, and media.</p>
              <Link to="/speaking" className="btn-primary mt-4 !py-2.5 !px-5 text-xs">Book a talk <ArrowRight /></Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
