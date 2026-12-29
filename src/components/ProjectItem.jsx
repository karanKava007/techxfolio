import { ArrowUpRight } from 'lucide-react'
import ProjectImage from './ProjectImage.jsx'
import ProjectWebWork from './ProjectWebWork.jsx'

const linkLabels = { live: 'View live', playStore: 'Google Play', appStore: 'App Store' }

export default function ProjectItem({ project, index }) {
  const { name, active, description, technologies, screenshot, links, features, engineering } =
    project
  const activeLinks = Object.entries(linkLabels).filter(([key]) => links[key])

  return (
    <article>
      <div className="reveal group grid items-center gap-x-12 gap-y-6 md:grid-cols-2">
        <ProjectImage src={screenshot} alt={`Screenshot of ${name}`} name={name} index={index} />

        <div>
          {active && (
            <p className="mb-3 w-fit rounded-md bg-action px-2.5 py-1.5 text-[0.8125rem] leading-none font-semibold text-white">
              Current project
            </p>
          )}
          <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em] md:text-3xl">
            {name}
          </h3>
          <p className="mt-3 max-w-[56ch] text-muted md:text-lg">{description}</p>

          {technologies.length > 0 && (
            <ul
              aria-label="Technologies"
              className="mt-5 flex flex-wrap gap-1.5 text-[0.8125rem] leading-none"
            >
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-line-strong/60 bg-base-900/70 px-2.5 py-1.5"
                >
                  {technology}
                </li>
              ))}
            </ul>
          )}

          {activeLinks.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-x-6">
              {activeLinks.map(([key, label]) => (
                <a
                  key={key}
                  href={links[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-blue transition-colors hover:text-ink"
                >
                  {label}
                  <span className="sr-only"> for {name} (opens in a new tab)</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </p>
          )}
        </div>
      </div>

      {features && (
        <ProjectWebWork projectName={name} features={features} engineering={engineering} />
      )}
    </article>
  )
}
