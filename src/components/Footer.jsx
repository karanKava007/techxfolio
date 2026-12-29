import { personalInfo } from '../data/personalInfo.js'
import ResumeLinks from './ResumeLinks.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-base-900">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-[0.9375rem]">
        <p className="text-muted">
          {personalInfo.name}, {personalInfo.title}
        </p>
        <ResumeLinks />
      </div>
    </footer>
  )
}
