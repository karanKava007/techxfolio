import { ArrowUpRight } from 'lucide-react'
import ProjectImage from './ProjectImage.jsx'

/** Features and engineering work, shown under a project that lists them. */
export default function ProjectWebWork({ projectName, features, engineering = [] }) {
  return (
    <div className="mt-12 md:mt-16">
      <h4 className="reveal text-xl font-semibold tracking-[-0.025em] md:text-2xl">
        Web features I built
      </h4>
      <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ name, description, image, url }, index) => (
          <li key={name} className="reveal" style={{ '--i': index % 3 }}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block outline-offset-8"
            >
              <ProjectImage src={image} alt="" name={name} index={index} />
              <span className="mt-4 flex items-center gap-1 font-semibold transition-colors group-hover:text-blue">
                {name}
                <ArrowUpRight size={16} aria-hidden="true" className="text-blue" />
              </span>
              <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">
                {description}
              </span>
              <span className="sr-only">
                Open on the {projectName} website (opens in a new tab)
              </span>
            </a>
          </li>
        ))}
      </ul>

      {engineering.length > 0 && (
        <dl className="reveal mt-12 grid gap-x-6 gap-y-6 border-t border-line-strong pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {engineering.map(({ title, detail }) => (
            <div key={title}>
              <dt className="font-semibold text-blue">{title}</dt>
              <dd className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
