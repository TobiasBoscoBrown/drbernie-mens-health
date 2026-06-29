import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { ArrowRight } from '../components/Icons'

type Item = { outlet: string; type: string; title: string; note: string; placeholder?: boolean }

const sections: { heading: string; items: Item[] }[] = [
  {
    heading: 'Podcasts',
    items: [
      { outlet: 'BackTable Urology Podcast', type: 'Podcast', title: 'Featured guest on the BackTable Urology Podcast', note: 'A conversation on men’s sexual and reproductive health for a clinical audience.' },
    ],
  },
  {
    heading: 'Interviews & Features',
    items: [
      { outlet: 'Urology Times', type: 'Interview / Feature', title: 'Featured in Urology Times', note: 'Interviews and features covering advances and perspectives in men’s health.' },
    ],
  },
  {
    heading: 'Conferences & Education',
    items: [
      { outlet: 'AUA 2025', type: 'Conference', title: 'Pearls & Perspectives — AUA 2025', note: 'Presenter at the American Urological Association annual meeting programming.' },
      { outlet: 'Jackson Hole Seminars', type: 'Conference', title: 'Invited speaker — Jackson Hole Seminars', note: 'Faculty contribution to a national urology education seminar.' },
    ],
  },
  {
    heading: 'Television & Press',
    items: [
      { outlet: 'National Media', type: 'TV / Broadcast', title: 'Appearance details coming soon', note: 'Template placeholder — upcoming national media appearance to be listed here.', placeholder: true },
      { outlet: 'Press', type: 'Press', title: 'Appearance details coming soon', note: 'Template placeholder — press coverage to be added on launch.', placeholder: true },
    ],
  },
]

function Card({ item }: { item: Item }) {
  return (
    <article className={`reveal group flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${item.placeholder ? 'border-dashed border-ink/20 bg-cream-dark' : 'border-ink/10 bg-white hover:border-accent/40 hover:shadow-lg'}`}>
      <div className="flex items-center justify-between">
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${item.placeholder ? 'bg-ink/10 text-ink/50' : 'bg-accent/15 text-accent-dark'}`}>{item.type}</span>
        {item.placeholder && <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">Template</span>}
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-ink-900">{item.title}</h3>
      <p className="mt-1 text-sm font-medium text-accent-dark">{item.outlet}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{item.note}</p>
      {!item.placeholder && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900 opacity-0 transition-opacity group-hover:opacity-100">
          Link coming soon <ArrowRight />
        </span>
      )}
    </article>
  )
}

export default function Media() {
  return (
    <>
      <Seo
        title="Media — Dr. Helen Bernie, DO, MPH"
        description="Dr. Helen Bernie's media: featured in Urology Times, the BackTable Urology Podcast, AUA 2025 programming, and Jackson Hole Seminars."
        path="/media"
      />
      <PageHeader
        eyebrow="Media & Appearances"
        title="Where Dr. Bernie shows up — and shares the science."
        intro="Podcasts, interviews, conference stages, and press. A growing record of bringing evidence-based men's health to wider audiences."
      />

      <div className="bg-cream">
        {sections.map((s) => (
          <section key={s.heading} className="container-x py-14 first:pt-20" aria-labelledby={`sec-${s.heading}`}>
            <h2 id={`sec-${s.heading}`} className="reveal font-serif text-2xl font-semibold text-ink-900">{s.heading}</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {s.items.map((it) => <Card key={it.title + it.outlet} item={it} />)}
            </div>
          </section>
        ))}
        <div className="container-x pb-20">
          <p className="reveal rounded-xl border border-ink/10 bg-cream-dark p-5 text-center text-sm text-ink/55">
            Verified appearances are listed by name without fabricated quotes. Cards marked <em>Template</em> are placeholders for upcoming items.
          </p>
        </div>
      </div>
    </>
  )
}
