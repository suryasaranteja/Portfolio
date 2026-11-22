import { useState } from 'react'
import SkillMarquee from '../components/sections/SkillMarquee'
import PageHeader from '../components/ui/PageHeader'
import SkillTile from '../components/ui/SkillTile'
import { marqueeRows, skillGroups } from '../data/skills'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Skills() {
  usePageMeta('Skills', 'Languages, frameworks, databases, cloud, and testing tools Surya Saran Teja works with.')
  const [active, setActive] = useState('all')
  const groups = active === 'all' ? skillGroups : skillGroups.filter((g) => g.id === active)

  return (
    <>
      <PageHeader title="Skills" lead="The technologies I use, grouped by where they sit in the stack. Hover over any logo for a closer look." />

      <div className="mx-auto max-w-[90rem]">
        <SkillMarquee rows={marqueeRows} />
      </div>

      <section className="page mt-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          <button type="button" className="filter" aria-pressed={active === 'all'} onClick={() => setActive('all')}>
            All
          </button>
          {skillGroups.map((g) => (
            <button key={g.id} type="button" className="filter" aria-pressed={active === g.id} onClick={() => setActive(g.id)}>
              {g.label}
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-12" aria-live="polite">
          {groups.map((g) => (
            <section key={g.id} aria-labelledby={`skills-${g.id}`} className="border-t border-line pt-6">
              <p className="kicker mb-2" aria-hidden="true">
                {'// '}
                {g.id}
              </p>
              <h2 id={`skills-${g.id}`} className="text-xl font-bold">
                {g.label}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-4">
                {g.skills.map((s) => (
                  <li key={s}>
                    <SkillTile name={s} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
