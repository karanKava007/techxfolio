import { experience } from '../data/experience.js'
import Section from './Section.jsx'

export default function Experience() {
  const { company, position, start, startDate, end, location, responsibilities } = experience

  return (
    <Section
      id="experience"
      title="Professional experience"
      lead="My day-to-day work, grouped by the part of the app it touches."
      className="frost bg-base-800/60"
    >
      <article className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="reveal self-start lg:sticky lg:top-28">
          <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em] md:text-3xl">
            {company}
          </h3>
          <p className="mt-2 font-semibold text-blue">{position}</p>
          <p className="mt-1 text-muted">{location}</p>

          <div className="mt-8 max-w-sm">
            <div className="flex items-center" aria-hidden="true">
              <span className="size-3 rounded-full border-2 border-blue" />
              <span className="draw h-0.5 flex-1 bg-linear-to-r from-blue to-violet" />
              <span className="size-3 rounded-full bg-violet" />
            </div>
            <p className="mt-3 flex justify-between text-[0.9375rem] font-medium">
              <time dateTime={startDate}>{start}</time>
              <span className="sr-only"> to </span>
              <span>{end}</span>
            </p>
          </div>
        </div>

        <div>
          {responsibilities.map(({ title, items }) => (
            <section
              key={title}
              className="reveal grid gap-x-8 gap-y-3 border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[11rem_1fr]"
            >
              <h4 className="leading-snug font-semibold">{title}</h4>
              <ul className="space-y-2.5 text-muted">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </Section>
  )
}
