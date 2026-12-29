import { certifications, education } from '../data/education.js'
import { personalInfo } from '../data/personalInfo.js'
import Section from './Section.jsx'

function Column({ title, order, children }) {
  return (
    <div className="reveal border-t border-line-strong pt-5" style={{ '--i': order }}>
      <h3 className="font-semibold text-blue">{title}</h3>
      <dl className="mt-4 space-y-5">{children}</dl>
    </div>
  )
}

function Entry({ title, children }) {
  return (
    <div>
      <dt className="leading-snug font-semibold">{title}</dt>
      <dd className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{children}</dd>
    </div>
  )
}

export default function Education() {
  return (
    <Section id="education" title="Education, certifications and languages" className="bg-base-800">
      <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
        <Column title="Certifications" order={0}>
          {certifications.map(({ title, institute, grade }) => (
            <Entry key={title} title={title}>
              {institute}
              <br />
              Grade {grade}
            </Entry>
          ))}
        </Column>
        <Column title="Education" order={1}>
          {education.map(({ title, detail }) => (
            <Entry key={title} title={title}>
              {detail}
            </Entry>
          ))}
        </Column>
        <Column title="Languages" order={2}>
          {personalInfo.languages.map(({ name, level }) => (
            <Entry key={name} title={name}>
              {level}
            </Entry>
          ))}
        </Column>
      </div>
    </Section>
  )
}
