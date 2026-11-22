import EducationPhoto from '../components/ui/EducationPhoto'
import PageHeader from '../components/ui/PageHeader'
import { education } from '../data/education'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Education() {
  usePageMeta(
    'Education',
    'Education of Surya Saran Teja: MS from Northeastern University and B.Tech from Gandhi Institute of Technology and Management (GITAM).',
  )
  return (
    <>
      <PageHeader title="Education" />
      <section className="page grid gap-6">
        {education.map((e) => (
          <article
            key={e.school}
            className="group overflow-hidden rounded-3xl border border-line bg-surface md:has-[.edu-photo]:grid md:has-[.edu-photo]:grid-cols-[18rem_1fr]"
          >
            <EducationPhoto
              src={e.photo}
              alt={e.photoAlt}
              className="aspect-video rounded-t-3xl md:aspect-auto md:min-h-64 md:rounded-none md:rounded-l-3xl"
            />
            {/* Beside a photo, the text stacks until there is room for its own two columns */}
            <div className="grid gap-4 p-7 md:grid-cols-[12rem_1fr] md:p-9 md:group-has-[.edu-photo]:grid-cols-1 lg:group-has-[.edu-photo]:grid-cols-[12rem_1fr]">
              <p className="text-muted">
                Graduated
                <br />
                <span className="font-semibold text-fg">{e.graduated}</span>
              </p>
              <div>
                <h2 className="text-2xl font-bold">{e.school}</h2>
                <p className="mt-1 text-lg">{e.degree}</p>
                <p className="mt-1 text-muted">{e.location}</p>
                {e.coursework && (
                  <>
                    <h3 className="mt-6 text-sm font-semibold text-muted">Relevant coursework</h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {e.coursework.map((c) => (
                        <li key={c} className="chip text-fg">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
