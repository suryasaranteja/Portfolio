import CareerClimb from '../components/sections/CareerClimb'
import ExperienceTimeline from '../components/sections/ExperienceTimeline'
import PageHeader from '../components/ui/PageHeader'
import { experience } from '../data/experience'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Experience() {
  usePageMeta('Experience', 'Professional experience of Surya Saran Teja, from Java internships to leading a website team.')
  return (
    <>
      <PageHeader title="Experience" lead="Roles across enterprise, startup, and education technology teams, most recent first." />
      <div className="page mb-16">
        <CareerClimb />
      </div>
      <section className="page">
        <ExperienceTimeline items={experience} />
      </section>
    </>
  )
}
