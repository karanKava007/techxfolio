import { projects } from '../data/projects.js'
import ProjectItem from './ProjectItem.jsx'
import Section from './Section.jsx'

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" className="frost bg-base-900/50">
      <ul>
        {projects.map((project, index) => (
          <li
            key={project.name}
            className="border-t border-line py-12 first:border-t-0 first:pt-0 last:pb-0 md:py-16"
          >
            <ProjectItem project={project} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
