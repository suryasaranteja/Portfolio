import SkillTile from '../ui/SkillTile'
import Marquee from './Marquee'

export default function SkillMarquee({ rows }) {
  return (
    <Marquee
      rows={rows}
      label="Technologies I work with"
      renderItem={(name, focusable) => <SkillTile name={name} focusable={focusable} />}
    />
  )
}
