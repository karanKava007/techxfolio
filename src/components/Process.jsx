'use client'

import { useEffect, useRef, useState } from 'react'
import { layers } from '../data/process.js'
import AppStack from './AppStack.jsx'
import Section from './Section.jsx'

/** Explains each layer of an app while the matching plate slides out of the stack. */
export default function Process() {
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  useEffect(() => {
    const items = [...listRef.current.children]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(items.indexOf(target))
        }
      },
      { rootMargin: '-60% 0px -39% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <Section
      id="process"
      title="How I build an app"
      lead="A mobile app is more than its screens. These are the four layers I work on, from what people see down to the store release."
      className="frost bg-base-800/60"
    >
      <div className="lg:grid lg:grid-cols-2 lg:gap-16">
        <div className="sticky top-16 z-10 -mx-5 border-b border-line bg-base-800 py-3 md:-mx-10 lg:top-[calc(50vh-15rem)] lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent [@media(max-height:560px)]:static">
          <div className="mx-auto w-48 sm:w-64 lg:w-full lg:max-w-[29rem]">
            <AppStack active={active} />
          </div>
        </div>

        <ul ref={listRef}>
          {layers.map(({ title, explanation, points }, index) => (
            <li
              key={title}
              className="flex min-h-[46svh] flex-col justify-center py-8 lg:min-h-[62vh]"
            >
              <div
                className={`border-l-2 pl-6 transition-colors duration-500 md:pl-8 ${active === index ? 'border-blue' : 'border-line'}`}
              >
                <h3
                  className={`text-[clamp(1.6rem,3vw,2.25rem)] leading-tight font-semibold tracking-[-0.035em] transition-colors duration-500 ${active === index ? 'text-blue' : 'text-ink'}`}
                >
                  {title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-muted md:text-lg">{explanation}</p>
                <ul className="mt-5 space-y-1.5 font-medium">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
