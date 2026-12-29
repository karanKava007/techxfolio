import { Download, Mail } from 'lucide-react'
import { personalInfo } from '../data/personalInfo.js'

/**
 * Downloads the PDF when it exists in public/ (checked in vite.config.js).
 * Until then it opens an email request instead of a broken download.
 */
export default function ResumeLink({ className = '' }) {
  const classes = `inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-blue ${className}`

  if (__RESUME_AVAILABLE__) {
    return (
      <a href={personalInfo.resumePath} download className={classes}>
        <Download size={18} aria-hidden="true" />
        Download Resume
      </a>
    )
  }

  const subject = encodeURIComponent('Resume request')
  return (
    <a href={`mailto:${personalInfo.contact.email}?subject=${subject}`} className={classes}>
      <Mail size={18} aria-hidden="true" />
      Request Resume
    </a>
  )
}
