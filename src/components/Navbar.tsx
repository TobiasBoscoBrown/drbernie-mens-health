import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/media', label: 'Media' },
  { to: '/speaking', label: 'Speaking' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(14,37,64,0.08)]' : 'bg-cream/0'}`}>
      <nav className="container-x flex h-[68px] items-center justify-between" aria-label="Primary">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 font-serif text-sm font-bold text-accent">HB</span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[15px] font-semibold text-ink-900">Dr. Helen Bernie</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink/50">DO · MPH · Urology</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'text-ink-900' : 'text-ink/60 hover:text-ink-900'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link to="/speaking" className="btn-primary !py-2.5 !px-5">Book a Talk</Link>
        </div>

        <button
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-ink-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <div className="flex w-6 flex-col gap-[5px]">
            <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-full bg-current transition-transform duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      <div className={`fixed inset-0 z-40 bg-ink-900 transition-all duration-400 md:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className="container-x flex h-full flex-col justify-center gap-2 pb-20">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 50 + 80}ms` : '0ms' }}
              className={({ isActive }) =>
                `transform font-serif text-3xl font-medium transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'} ${isActive ? 'text-accent' : 'text-cream/90'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/speaking" onClick={() => setOpen(false)} className="btn-primary mt-8 w-fit">Book a Talk</Link>
        </div>
      </div>
    </header>
  )
}
