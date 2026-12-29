'use client'

import { useState } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import { personalInfo } from '../data/personalInfo.js'
import AppStack from './AppStack.jsx'
import ButtonLink from './ButtonLink.jsx'
import ResumeLinks from './ResumeLinks.jsx'

const order = (i) => ({ '--i': i })

export default function Hero() {
  const [layer, setLayer] = useState(null)

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="shell">
        <div className="grid items-center gap-x-8 gap-y-12 pt-10 pb-12 md:pt-14 lg:min-h-[calc(100svh-14.5rem)] lg:grid-cols-[1.02fr_1fr] lg:py-10">
          <div>
            <p className="rise flex items-center gap-2 text-[0.9375rem] font-medium text-muted">
              <MapPin size={18} className="shrink-0 text-blue" aria-hidden="true" />
              {personalInfo.availability}
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-[clamp(2.9rem,6.4vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.05em]"
            >
              {["Hi, I'm ", `${personalInfo.name}.`].map((text, i) => (
                <span key={text} className="-mb-[0.14em] block overflow-clip pb-[0.14em]">
                  <span className="rise-line block" style={order(i + 1)}>
                    {text}
                  </span>
                </span>
              ))}
            </h1>
            <p
              style={order(4)}
              className="rise mt-6 text-xl font-semibold tracking-[-0.02em] text-blue md:text-2xl"
            >
              {personalInfo.title}
            </p>
            <p
              style={order(5)}
              className="rise mt-4 max-w-[56ch] text-muted md:text-lg md:leading-[1.65]"
            >
              {personalInfo.heroDescription}
            </p>
            <div style={order(6)} className="rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
              <ButtonLink href="#projects">
                Explore My Work
                <ArrowDown
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/button:translate-y-1"
                />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Let's Connect
              </ButtonLink>
            </div>
            <ResumeLinks style={order(7)} className="rise mt-4" />
          </div>
          <AppStack active={layer} onActivate={setLayer} intro labels />
        </div>

        <dl className="glass mb-10 grid rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {personalInfo.quickFacts.map(({ label, value }, i) => (
            <div
              key={label}
              style={order(8 + i)}
              className="rise flex gap-4 border-line px-5 py-3.5 not-last:border-b sm:block sm:border-b-0 sm:px-6 sm:py-5 lg:not-first:border-l"
            >
              <dt className="w-28 shrink-0 text-sm text-muted sm:w-auto">{label}</dt>
              <dd className="text-[0.9375rem] leading-snug font-medium sm:mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
