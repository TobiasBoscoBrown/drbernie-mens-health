import { Link } from 'react-router-dom'
import { Instagram, LinkedIn, XTwitter, YouTube } from './Icons'

const socials = [
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'LinkedIn', href: '#', Icon: LinkedIn },
  { label: 'X (Twitter)', href: '#', Icon: XTwitter },
  { label: 'YouTube', href: '#', Icon: YouTube },
]

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-cream/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-serif text-sm font-bold text-ink-900">HB</span>
            <span className="font-serif text-lg font-semibold text-cream">Dr. Helen Bernie</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            Board-certified urologist and national educator advancing evidence-based men's health.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-accent hover:text-accent">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[['Home','/'],['About','/about'],['Media','/media'],['Speaking','/speaking'],['Contact','/contact']].map(([l,t]) => (
              <li key={t}><Link to={t} className="text-cream/70 transition-colors hover:text-cream">{l}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Inquiries</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            <li>Media &amp; Press</li>
            <li>Speaking &amp; Keynotes</li>
            <li>Partnerships</li>
          </ul>
          <Link to="/contact" className="btn-ghost-light mt-5 !py-2 !px-4 text-xs">Get in touch</Link>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dr. Helen Bernie. Educational content only — not medical advice.</p>
          <p>Demo V1 built for Dr. Helen Bernie by Tobias Brown — sample content for review.</p>
        </div>
      </div>
    </footer>
  )
}
