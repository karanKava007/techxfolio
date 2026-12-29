import { ArrowUpRight } from 'lucide-react'
import { useCallback, useState } from 'react'
import ProjectPlaceholder from './ProjectPlaceholder.jsx'

const linkLabels = { live: 'View live', playStore: 'Google Play', appStore: 'App Store' }

export default function ProjectCard({ project, index }) {
  const { name, description, technologies, screenshot, links } = project
  const [imageFailed, setImageFailed] = useState(false)
  // On the prerendered page an image can fail before React is listening for errors.
  const checkImage = useCallback((image) => {
    if (image?.complete && image.naturalWidth === 0) setImageFailed(true)
  }, [])
  const activeLinks = Object.entries(linkLabels).filter(([key]) => links[key])

  return (
    <article className="group flex h-full gap-4 sm:flex-col sm:gap-5">
      <div className="aspect-[4/5] w-28 shrink-0 self-start overflow-hidden rounded-xl border border-line bg-base-800 transition duration-500 ease-out-soft group-hover:-translate-y-1.5 group-hover:border-blue sm:w-full sm:rounded-2xl">
        {screenshot && !imageFailed ? (
          <img
            ref={checkImage}
            src={screenshot}
            alt={`${name} app screenshot`}
            width="800"
            height="1000"
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover object-top transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPlaceholder name={name} index={index} />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-xl leading-tight font-semibold tracking-[-0.025em]">{name}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{description}</p>

        <ul
          aria-label="Technologies"
          className="mt-3 flex flex-wrap gap-1.5 text-[0.8125rem] leading-none"
        >
          {technologies.length > 0 ? (
            technologies.map((technology) => (
              <li key={technology} className="rounded-md bg-base-700 px-2.5 py-1.5 text-ink">
                {technology}
              </li>
            ))
          ) : (
            <li className="rounded-md border border-dashed border-line-strong px-2.5 py-1.5 text-muted">
              Tech stack to be added
            </li>
          )}
        </ul>

        {activeLinks.length > 0 && (
          <p className="mt-2 flex flex-wrap gap-x-5">
            {activeLinks.map(([key, label]) => (
              <a
                key={key}
                href={links[key]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-[0.9375rem] font-semibold text-blue hover:text-ink"
              >
                {label}
                <span className="sr-only"> for {name} (opens in a new tab)</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}
