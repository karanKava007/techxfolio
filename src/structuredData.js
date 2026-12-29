import { certifications } from './data/education.js'
import { experience } from './data/experience.js'
import { personalInfo } from './data/personalInfo.js'
import { projects } from './data/projects.js'
import { site } from './data/site.js'
import { coreSkills, skillGroups } from './data/skills.js'

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`
const [givenName, familyName] = personalInfo.name.split(' ')

const person = {
  '@type': 'Person',
  '@id': personId,
  name: personalInfo.name,
  givenName,
  familyName,
  url: `${site.url}/`,
  jobTitle: personalInfo.title,
  description: site.description,
  worksFor: { '@type': 'Organization', name: experience.company },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  knowsAbout: [...coreSkills, ...skillGroups].flatMap(({ skills }) => skills),
  knowsLanguage: personalInfo.languages.map(({ name }) => name),
  hasCredential: certifications.map(({ title, institute }) => ({
    '@type': 'EducationalOccupationalCredential',
    name: title,
    recognizedBy: { '@type': 'Organization', name: institute },
  })),
  sameAs: [personalInfo.contact.linkedin, personalInfo.contact.github],
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${site.url}/`,
  name: personalInfo.name,
  description: site.description,
  inLanguage: 'en',
  publisher: { '@id': personId },
}

export const homeData = {
  '@context': 'https://schema.org',
  '@graph': [
    website,
    person,
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#webpage`,
      url: `${site.url}/`,
      name: site.title,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      dateModified: new Date().toISOString(),
    },
    {
      '@type': 'ItemList',
      name: `Projects by ${personalInfo.name}`,
      itemListElement: projects.map(({ name, description, links }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name,
          description,
          url: links.live || links.playStore || `${site.url}/#projects`,
        },
      })),
    },
  ],
}

export const resumeData = {
  '@context': 'https://schema.org',
  '@graph': [
    website,
    person,
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/resume#webpage`,
      url: `${site.url}/resume`,
      name: `${personalInfo.name} Resume`,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: personalInfo.name, item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Resume', item: `${site.url}/resume` },
      ],
    },
  ],
}
