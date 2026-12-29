import { coreSkills, skillGroups } from '../data/skills.js'
import Section from './Section.jsx'

function SkillGroup({ title, note, skills, wide, order }) {
  return (
    <div
      className={`glass reveal rounded-2xl p-5 md:p-6 ${wide ? 'sm:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}
      style={{ '--i': order }}
    >
      <h3 className="font-semibold text-blue">{title}</h3>
      <p className="mt-1 max-w-[44ch] text-[0.9375rem] leading-relaxed text-muted">{note}</p>
      <ul className={`mt-4 space-y-1.5 font-medium ${wide ? 'gap-x-8 sm:columns-2' : ''}`}>
        {skills.map((skill) => (
          <li key={skill} className="break-inside-avoid">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" lead="What I use, and what I use it for.">
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        {coreSkills.map(({ title, note, skills }, index) => (
          <div key={title} className="reveal" style={{ '--i': index }}>
            <h3 className="font-semibold text-blue">{title}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">{note}</p>
            <ul className="mt-3 text-[clamp(2rem,5vw,3.75rem)] leading-[1.12] font-semibold tracking-[-0.045em]">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-14 grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, index) => (
          <SkillGroup key={group.title} {...group} order={index % 3} />
        ))}
      </div>
    </Section>
  )
}
