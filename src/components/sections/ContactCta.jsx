import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'

export default function ContactCta() {
  return (
    <section aria-labelledby="cta-title" className="page mt-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-mist ring-1 ring-transparent md:px-14 md:py-16 dark:bg-surface dark:ring-line">
        <div aria-hidden="true" className="absolute top-0 right-0 bottom-0 hidden w-40 flex-col justify-center gap-2 md:flex">
          <span className="h-5 rounded-l-full bg-interface" />
          <span className="h-5 translate-x-4 rounded-l-full bg-api" />
          <span className="h-5 translate-x-8 rounded-l-full bg-data" />
          <span className="h-5 translate-x-12 rounded-l-full bg-cloud ring-1 ring-mist/20" />
        </div>
        <h2 id="cta-title" className="max-w-2xl pr-0 text-3xl font-bold md:pr-40 md:text-4xl">
          Hiring for a <span className="whitespace-nowrap">full-stack</span> or Java role?
        </h2>
        <p className="mt-4 max-w-lg text-lg text-mist/80">
          I’m looking for full-time software engineering roles in the US. I’d be glad to hear about your team.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="btn bg-signal text-ink hover:bg-mist">
            Get in touch
          </Link>
          <a href={`mailto:${profile.email}`} className="btn border border-mist/30 text-mist hover:border-mist">
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  )
}
