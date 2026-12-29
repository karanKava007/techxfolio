import { ArrowUpRight, Download } from 'lucide-react'
import Link from 'next/link'
import ButtonLink from '../../components/ButtonLink.jsx'
import JsonLd from '../../components/JsonLd.jsx'
import { certifications, education } from '../../data/education.js'
import { experience } from '../../data/experience.js'
import { personalInfo } from '../../data/personalInfo.js'
import { projects } from '../../data/projects.js'
import { site } from '../../data/site.js'
import { coreSkills, skillGroups } from '../../data/skills.js'
import { resumeData } from '../../structuredData.js'

const title = `${personalInfo.name} Resume | ${personalInfo.title}`
const description =
  'Resume of Karan Kava: React Native, React and Next.js developer at Intus Software Solutions, Surat. Skills, experience, nine projects, certifications and PDF.'

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/resume' },
  openGraph: {
    type: 'profile',
    url: '/resume',
    siteName: personalInfo.name,
    title,
    description,
    locale: 'en_IN',
    images: [site.shareImage],
  },
}

const linkClass = 'font-semibold text-blue transition-colors hover:text-ink'

function Block({ title, children }) {
  return (
    <section className="grid gap-x-10 gap-y-5 border-t border-line-strong py-10 md:grid-cols-[13rem_1fr]">
      <h2 className="text-xl font-semibold tracking-[-0.025em] text-blue">{title}</h2>
      <div>{children}</div>
    </section>
  )
}

export default function ResumePage() {
  const { email, phone, linkedin, github } = personalInfo.contact
  const { company, position, start, startDate, end, location, responsibilities } = experience

  return (
    <article className="frost bg-base-900/50">
      <div className="shell pt-12 pb-16 md:pt-20">
        <header className="pb-10">
          <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
            {personalInfo.name}'s resume
          </h1>
          <p className="mt-4 text-xl font-semibold tracking-[-0.02em] text-blue">
            {personalInfo.title}
          </p>
          <address className="mt-4 flex flex-wrap gap-x-6 not-italic">
            {[
              [email, `mailto:${email}`],
              [phone, `tel:${phone.replaceAll(' ', '')}`],
              ['LinkedIn', linkedin],
              ['GitHub', github],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={`${linkClass} inline-flex min-h-11 items-center`}
              >
                {label}
              </a>
            ))}
          </address>
          <div className="mt-5">
            <ButtonLink href={personalInfo.resumeUrl} download>
              <Download size={18} aria-hidden="true" />
              Download PDF
            </ButtonLink>
          </div>
        </header>

        <Block title="Summary">
          <div className="max-w-[68ch] space-y-4 text-muted md:text-lg">
            {personalInfo.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Block>

        <Block title="Experience">
          <h3 className="text-xl leading-snug font-semibold">
            {position}, {company}
          </h3>
          <p className="mt-1 text-muted">
            <time dateTime={startDate}>{start}</time> to {end}, {location}
          </p>
          <ul className="mt-5 max-w-[68ch] list-disc space-y-2 pl-5 text-muted marker:text-blue">
            {responsibilities
              .flatMap(({ items }) => items)
              .map((item) => (
                <li key={item}>{item}</li>
              ))}
          </ul>
        </Block>

        <Block title="Skills">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[...coreSkills, ...skillGroups].map(({ title: group, skills }) => (
              <div key={group}>
                <dt className="font-semibold">{group}</dt>
                <dd className="mt-1 text-muted">{skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Projects">
          <ul className="space-y-7">
            {projects.map(({ name, description: summary, technologies, links }) => {
              const url = links.live || links.playStore
              return (
                <li key={name} className="max-w-[68ch]">
                  <h3 className="text-lg font-semibold">
                    {url ? (
                      <a href={url} className={`${linkClass} inline-flex items-center gap-1`}>
                        {name}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      name
                    )}
                  </h3>
                  <p className="mt-1 text-muted">{summary}</p>
                  <p className="mt-1 text-[0.9375rem] font-medium">{technologies.join(', ')}</p>
                </li>
              )
            })}
          </ul>
        </Block>

        <Block title="Certifications and education">
          <ul className="space-y-4">
            {certifications.map(({ title: name, institute, grade }) => (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                <span className="block text-muted">
                  {institute}, grade {grade}
                </span>
              </li>
            ))}
            {education.map(({ title: name, detail }) => (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                <span className="block text-muted">{detail}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Languages">
          <ul className="space-y-2">
            {personalInfo.languages.map(({ name, level }) => (
              <li key={name}>
                <span className="font-semibold">{name}:</span>{' '}
                <span className="text-muted">{level}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Link href="/" className={`${linkClass} inline-flex min-h-11 items-center`}>
          See {personalInfo.name}'s portfolio
        </Link>
      </div>
      <JsonLd data={resumeData} />
    </article>
  )
}
