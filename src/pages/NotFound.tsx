import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { ArrowRight } from '../components/Icons'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found — Dr. Helen Bernie" description="The page you’re looking for doesn’t exist." path="/404" />
      <section className="bg-ink-900 text-cream">
        <div className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
          <p className="font-serif text-7xl font-semibold text-accent">404</p>
          <h1 className="mt-4 font-serif text-3xl font-semibold">This page wandered off.</h1>
          <p className="mt-3 max-w-md text-cream/65">The page you're looking for doesn't exist or has moved.</p>
          <Link to="/" className="btn-primary mt-8">Back home <ArrowRight /></Link>
        </div>
      </section>
    </>
  )
}
