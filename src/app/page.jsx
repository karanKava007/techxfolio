import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'
import Education from '../components/Education.jsx'
import Experience from '../components/Experience.jsx'
import Hero from '../components/Hero.jsx'
import JsonLd from '../components/JsonLd.jsx'
import Process from '../components/Process.jsx'
import Projects from '../components/Projects.jsx'
import Quote from '../components/Quote.jsx'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import Skills from '../components/Skills.jsx'
import { personalInfo } from '../data/personalInfo.js'
import { quotes } from '../data/quotes.js'
import { site } from '../data/site.js'
import { homeData } from '../structuredData.js'

const [firstName, lastName] = personalInfo.name.split(' ')

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    firstName,
    lastName,
    url: '/',
    siteName: personalInfo.name,
    title: site.title,
    description: site.description,
    locale: 'en_IN',
    images: [site.shareImage],
  },
}

export default function HomePage() {
  return (
    <>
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
      <RevealOnScroll />
      <JsonLd data={homeData} />
    </>
  )
}
