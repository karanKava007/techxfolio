import localFont from 'next/font/local'
import Backdrop from '../components/Backdrop.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import { personalInfo } from '../data/personalInfo.js'
import { site } from '../data/site.js'
import './globals.css'

const manrope = localFont({
  src: '../assets/fonts/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${personalInfo.name}` },
  description: site.description,
  applicationName: personalInfo.name,
  authors: [{ name: personalInfo.name, url: site.url }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  // Phone numbers are linked by hand.
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  twitter: { card: 'summary_large_image' },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
}

// Light by default; a visitor's own choice is applied before the first paint.
const themeScript = `try{if(localStorage.getItem('theme')==='dark'){document.documentElement.dataset.theme='dark';document.querySelector('meta[name="theme-color"]').content='#070b16'}}catch{}`

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={manrope.variable}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#fbfcff" suppressHydrationWarning />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>
        {/* Not in <head>: Netlify adds a comment there, which breaks hydration of a script. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-base-900"
        >
          Skip to content
        </a>
        <Backdrop />
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
