import { Link } from 'react-router-dom'
import CareerClimb from '../components/sections/CareerClimb'
import ContactCta from '../components/sections/ContactCta'
import ExperienceTimeline from '../components/sections/ExperienceTimeline'
import ProjectCard from '../components/sections/ProjectCard'
import SkillMarquee from '../components/sections/SkillMarquee'
import StrataDiagram from '../components/sections/StrataDiagram'
import Avatar from '../components/ui/Avatar'
import EducationPhoto from '../components/ui/EducationPhoto'
import { DownloadIcon, GitHubIcon, LinkedInIcon } from '../components/ui/Icons'
import SectionHeading from '../components/ui/SectionHeading'
import { education } from '../data/education'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { marqueeRows } from '../data/skills'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta(profile.name, profile.intro)
  const orderedProjects = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]

  return (
    <>
      {/* Hero */}
      <section className="tech-grid">
        <div className="page grid items-center gap-14 pt-14 pb-20 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-28">
          <div>
            <div className="flex items-center gap-4">
              <Avatar size={56} />
              <p className="leading-snug text-muted">
                {profile.title.split(' | ').map((part) => (
                  <span key={part} className="block">
                    {part}
                  </span>
                ))}
                <span className="block">{profile.location}</span>
              </p>
            </div>
            <p className="mt-8 font-mono text-sm text-muted" aria-hidden="true">
              <span className="text-api">surya@boston</span>:~$ whoami
              <span className="cursor" />
            </p>
            <h1 className="text-display mt-3">{profile.name}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">{profile.intro}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/projects" className="btn btn-primary">
                View projects
              </Link>
              <a href={profile.resumePath} download className="btn btn-secondary">
                <DownloadIcon width={18} height={18} /> Download résumé
              </a>
              <Link to="/contact" className="btn btn-secondary">
                Contact me
              </Link>
            </div>

            <ul className="mt-8 flex items-center gap-2" aria-label="Profiles">
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <GitHubIcon />
                </a>
              </li>
              {profile.linkedinUrl && (
                <li>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
                  >
                    <LinkedInIcon />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <StrataDiagram />
        </div>
      </section>

      {/* Summary + featured skills */}
      <section aria-labelledby="summary-title" className="page grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
        <h2 id="summary-title" className="text-2xl font-bold md:text-3xl">
          Full-stack work, from the screen to the server
        </h2>
        <div>
          <p className="prose-serif">
            I’m a software developer with a master’s in Software Engineering Systems from Northeastern University. I
            work across the interface, API, data, and cloud layers, with a focus on Java and Spring Boot on the backend
            and React on the frontend. Today I lead the Website team at MyEdMaster, building a free, multilingual
            self-assessment platform for K-12 students.
          </p>
        </div>
      </section>

      {/* Tech stack: two rows of skill logos scrolling in opposite directions */}
      <section aria-labelledby="stack-title" className="mt-24">
        <div className="page">
          <SectionHeading id="stack-title" title="Tech stack" action={{ to: '/skills', label: 'All skills' }}>
            Hover over a logo to pause the row and take a closer look.
          </SectionHeading>
        </div>
        <div className="mx-auto max-w-[90rem]">
          <SkillMarquee rows={marqueeRows} />
        </div>
      </section>

      {/* All projects, featured first */}
      <section aria-labelledby="work-title" className="page mt-24">
        <SectionHeading id="work-title" title="Projects" action={{ to: '/projects', label: 'Filter and search projects' }}>
          The bars show which layers of the stack each project touched.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {orderedProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Experience preview */}
      <section aria-labelledby="experience-title" className="mt-24">
        <div className="page">
          <SectionHeading id="experience-title" title="Experience" action={{ to: '/experience', label: 'Full experience' }}>
            Teams I’ve built software with, from enterprise to startup to education technology.
          </SectionHeading>
        </div>
        <div className="page">
          <CareerClimb />
        </div>
        <div className="page mt-14">
          <ExperienceTimeline items={experience.slice(0, 3)} compact />
        </div>
      </section>

      {/* Education preview */}
      <section aria-labelledby="education-title" className="page mt-16">
        <SectionHeading id="education-title" title="Education" action={{ to: '/education', label: 'Education details' }} />
        <ul className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <li key={e.school} className="group overflow-hidden rounded-3xl border border-line bg-surface">
              <EducationPhoto src={e.photo} alt={e.photoAlt} className="aspect-video rounded-t-3xl" />
              <div className="p-6">
                <p className="text-sm text-muted">{e.graduated}</p>
                <h3 className="mt-2 text-xl font-bold">{e.school}</h3>
                <p className="mt-1 text-muted">{e.degree}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  )
}
