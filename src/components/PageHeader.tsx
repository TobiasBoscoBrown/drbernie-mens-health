export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-ink/10 bg-cream-dark">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative py-20 sm:py-24">
        <div className="max-w-3xl animate-fadeUp">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-ink-900 sm:text-5xl md:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{intro}</p>}
        </div>
      </div>
    </section>
  )
}
