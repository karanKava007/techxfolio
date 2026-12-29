import { personalInfo } from '../data/personalInfo.js'
import Section from './Section.jsx'

export default function About() {
  const [intro, ...paragraphs] = personalInfo.about

  return (
    <Section id="about" title={`About ${personalInfo.name}`}>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="reveal">
          <p className="text-[clamp(1.3rem,2.3vw,1.75rem)] leading-[1.4] font-medium tracking-[-0.02em]">
            {intro}
          </p>
          <div className="mt-7 max-w-[64ch] space-y-5 text-muted md:text-lg">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <dl style={{ '--i': 2 }} className="glass reveal grid grid-cols-2 self-start rounded-2xl">
          {personalInfo.highlights.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col border-line p-4 even:border-l nth-[n+3]:border-t sm:p-6"
            >
              <dt className="order-2 mt-1 text-sm text-muted">{label}</dt>
              <dd className="text-lg leading-tight font-semibold tracking-[-0.025em] sm:text-2xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
