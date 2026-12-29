import { Download, FileText } from 'lucide-react'
import { personalInfo } from '../data/personalInfo.js'

const linkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-blue'

/** Opens the resume PDF in a new tab, or downloads it. */
export default function ResumeLinks({ className = '', style }) {
  const { resumeUrl } = personalInfo

  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`} style={style}>
      <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <FileText size={18} aria-hidden="true" />
        View Resume
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href={resumeUrl} download className={linkClass}>
        <Download size={18} aria-hidden="true" />
        Download Resume
      </a>
    </div>
  )
}
