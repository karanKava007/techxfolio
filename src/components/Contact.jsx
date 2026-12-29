import { Mail, Phone } from 'lucide-react'
import { personalInfo } from '../data/personalInfo.js'
import ButtonLink from './ButtonLink.jsx'
import { GitHubIcon, LinkedInIcon } from './Icons.jsx'

export default function Contact() {
  const { email, phone, linkedin, github } = personalInfo.contact

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-linear-to-b from-base-900 to-glow"
    >
      <div className="shell py-[clamp(5rem,11vw,9.5rem)]">
        <h2
          id="contact-title"
          className="reveal-title -mb-[0.14em] max-w-[15ch] overflow-clip pb-[0.14em] text-[clamp(2.4rem,6.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
        >
          <span className="block">Have a project or opportunity in mind?</span>
        </h2>
        <p style={{ '--i': 2 }} className="reveal mt-6 max-w-[52ch] text-lg text-muted">
          I'm always interested in connecting with developers, recruiters, and teams building
          meaningful digital products.
        </p>
        <div
          style={{ '--i': 4 }}
          className="reveal mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <ButtonLink href={`mailto:${email}`}>
            <Mail size={18} aria-hidden="true" />
            <span className="sr-only">Email </span>
            {email}
          </ButtonLink>
          <ButtonLink href={`tel:${phone.replaceAll(' ', '')}`} variant="secondary">
            <Phone size={18} aria-hidden="true" />
            <span className="sr-only">Call </span>
            {phone}
          </ButtonLink>
          <ButtonLink href={linkedin} variant="secondary" external>
            <LinkedInIcon size={18} />
            LinkedIn
          </ButtonLink>
          <ButtonLink href={github} variant="secondary" external>
            <GitHubIcon size={18} />
            GitHub
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
