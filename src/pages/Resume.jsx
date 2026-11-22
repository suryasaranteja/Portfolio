import { Link } from 'react-router-dom'
import { DownloadIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { featuredSkills } from '../data/skills'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Resume() {
  usePageMeta('Résumé', 'View or download the résumé of software developer Surya Saran Teja.')

  return (
    <>
      <PageHeader title="Résumé" lead="Preview it here or download the PDF.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.resumePath} download className="btn btn-primary">
            <DownloadIcon width={18} height={18} /> Download résumé (PDF)
          </a>
          <a href={profile.resumePath} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Open in a new tab
          </a>
        </div>
      </PageHeader>

      <div className="page grid gap-12 lg:grid-cols-[1fr_18rem]">
        {/* Inline PDF preview; phones that can't embed PDFs see the fallback instead */}
        <object
          data={profile.resumePath}
          type="application/pdf"
          aria-label="Résumé preview"
          className="hidden h-[80vh] w-full rounded-3xl border border-line bg-surface md:block"
        >
          <div className="p-8">
            <p className="font-semibold">Your browser can’t show the PDF preview.</p>
            <a href={profile.resumePath} download className="link mt-2 inline-block">
              Download the résumé instead
            </a>
          </div>
        </object>
        <div className="rounded-3xl border border-line bg-surface p-7 md:hidden">
          <p className="font-semibold">The PDF preview is available on larger screens.</p>
          <a href={profile.resumePath} download className="link mt-2 inline-block">
            Download the résumé
          </a>
        </div>

        <aside className="space-y-8">
          <section>
            <h2 className="text-sm font-semibold text-muted">Core technologies</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {featuredSkills.map((s) => (
                <li key={s} className="chip text-fg">
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-sm font-semibold text-muted">Experience</h2>
            <ul className="mt-3 space-y-3">
              {experience.map((e) => (
                <li key={e.company}>
                  <p className="font-semibold">{e.company}</p>
                  <p className="text-sm text-muted">
                    {e.role}, {e.start} – {e.end}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <Link to="/contact" className="link inline-block font-semibold">
            Get in touch
          </Link>
        </aside>
      </div>
    </>
  )
}
