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
      className="bg-linear-to-b from-transparent to-glow"
    >
      <div className="shell pt-4 pb-[clamp(4rem,9vw,8rem)]">
        <div className="glass reveal rounded-3xl px-5 py-12 sm:px-10 md:px-14 md:py-20">
          <h2
            id="contact-title"
            className="reveal-title -mb-[0.14em] max-w-[15ch] overflow-clip pb-[0.14em] text-[clamp(2.4rem,6.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
          >
            <span className="block">Have a project or opportunity in mind?</span>
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg text-muted">
            I'm always interested in connecting with developers, recruiters, and teams building
            meaningful digital products.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
      </div>
    </section>
  )
}
