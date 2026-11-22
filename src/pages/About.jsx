import { Link } from 'react-router-dom'
import ContactCta from '../components/sections/ContactCta'
import ApprovalNote from '../components/ui/ApprovalNote'
import Avatar from '../components/ui/Avatar'
import PageHeader from '../components/ui/PageHeader'
import { usePageMeta } from '../hooks/usePageMeta'

export default function About() {
  usePageMeta('About', 'Background, engineering approach, and career goals of software developer Surya Saran Teja.')

  return (
    <>
      <PageHeader title="About me" lead="Software developer in Boston, working across the full stack with Java, Spring Boot, and React.">
        <div className="mt-8">
          <Avatar size={96} />
        </div>
      </PageHeader>

      <div className="page grid gap-14 lg:grid-cols-[1fr_17rem]">
        <article className="prose-serif">
          <h2 className="font-sans text-2xl font-bold">Background</h2>
          <p className="mt-4">
            I studied Computer Science and Engineering at Gandhi Institute of Technology and Management (GITAM), then
            spent close to two years at Cognizant as a Program Analyst, where I worked on a Spring Boot and Spring MVC
            banking application backed by MySQL. That work is where Java backend development became the center of what
            I do.
          </p>
          <p>
            I then completed a master’s in Software Engineering Systems at Northeastern University, finishing in
            December 2025. Coursework in object-oriented design, design patterns, and cloud computing shaped how I
            structure code and think about systems. During and after the program, I built React and Next.js projects
            at Ipser Labs, worked on Java services and Microsoft SQL Server databases at Byte Links Systems, and joined
            MyEdMaster, where I now lead the Website team.
          </p>

          <h2 className="mt-12 font-sans text-2xl font-bold">How I approach engineering</h2>
          <p className="mt-4">
            I like understanding a feature end to end: what the person on the screen needs, what the API has to
            guarantee, how the data is shaped, and how it all gets deployed. Working across those layers makes it
            easier to see where a problem really lives instead of patching symptoms in one place.
          </p>
          <p>
            I care about software that stays maintainable after launch. That means clear structure, readable code,
            sensible tests, and pull requests that a teammate can review without guessing.
          </p>

          <h2 className="mt-12 font-sans text-2xl font-bold">What I’m looking for</h2>
          <p className="mt-4">
            I’m looking for a full-time full-stack or Java software engineering role in the US, on a team that ships
            real products and values thoughtful engineering.
          </p>

          <ApprovalNote items={['Review this copy and edit anything that does not sound like you.']} />
        </article>

        <aside className="lg:pt-2">
          <h2 className="text-sm font-semibold text-muted">Quick facts</h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-muted">Based in</dt>
              <dd className="font-semibold">Boston, MA</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Focus</dt>
              <dd className="font-semibold">Java full-stack development</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Education</dt>
              <dd className="font-semibold">MS, Software Engineering Systems, Northeastern University</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Currently</dt>
              <dd className="font-semibold">Website Team Lead, MyEdMaster</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/experience" className="link font-semibold">
              See my experience
            </Link>
            <Link to="/projects" className="link font-semibold">
              See my projects
            </Link>
          </div>
        </aside>
      </div>

      <ContactCta />
    </>
  )
}
