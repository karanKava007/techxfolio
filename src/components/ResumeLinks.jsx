import { Download, FileText } from 'lucide-react'
import Link from 'next/link'
import { personalInfo } from '../data/personalInfo.js'

const linkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-blue'

/** Opens the resume page, or downloads the PDF. */
export default function ResumeLinks({ className = '', style }) {
  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`} style={style}>
      <Link href="/resume" className={linkClass}>
        <FileText size={18} aria-hidden="true" />
        View Resume
      </Link>
      <a href={personalInfo.resumeUrl} download className={linkClass}>
        <Download size={18} aria-hidden="true" />
        Download Resume
      </a>
    </div>
  )
}
