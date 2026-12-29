import { projects } from '../data/projects.js'
import { site } from '../data/site.js'

export const dynamic = 'force-static'

export default function sitemap() {
  const lastModified = new Date()
  const images = projects
    .flatMap(({ screenshot, features = [] }) => [screenshot, ...features.map(({ image }) => image)])
    .filter(Boolean)
    .map((path) => `${site.url}${path}`)

  return [
    { url: `${site.url}/`, lastModified, images },
    { url: `${site.url}/resume`, lastModified },
  ]
}
