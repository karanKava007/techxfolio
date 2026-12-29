import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import Section from './Section.jsx'

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects">
      <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-4">
        {projects.map((project, index) => (
          <li key={project.name} className="reveal" style={{ '--i': index % 4 }}>
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
