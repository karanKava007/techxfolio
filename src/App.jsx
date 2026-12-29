import About from './components/About.jsx'
import Backdrop from './components/Backdrop.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Process from './components/Process.jsx'
import Projects from './components/Projects.jsx'
import Quote from './components/Quote.jsx'
import Skills from './components/Skills.jsx'
import { experience } from './data/experience.js'
import { personalInfo } from './data/personalInfo.js'
import { quotes } from './data/quotes.js'
import { useReveal } from './useReveal.js'

const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  worksFor: { '@type': 'Organization', name: experience.company },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  sameAs: [personalInfo.contact.linkedin, personalInfo.contact.github],
})

export default function App() {
  useReveal()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-base-900"
      >
        Skip to content
      </a>
      <Backdrop />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Quote {...quotes.design} />
        <Process />
        <Skills />
        <Experience />
        <Quote {...quotes.readable} />
        <Projects />
        <Education />
        <Quote {...quotes.simplicity} />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </>
  )
}
