import { Download, FileText } from 'lucide-react'
import { personalInfo } from '../data/personalInfo.js'

const id = personalInfo.resumeDriveId
const links = [
  { label: 'View Resume', href: `https://drive.google.com/file/d/${id}/view`, Icon: FileText },
  {
    label: 'Download Resume',
    href: `https://drive.google.com/uc?export=download&id=${id}`,
    Icon: Download,
  },
]

/** Opens the resume on Google Drive, or downloads it directly. */
export default function ResumeLinks({ className = '', style }) {
  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`} style={style}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-blue"
        >
          <Icon size={18} aria-hidden="true" />
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  )
}
