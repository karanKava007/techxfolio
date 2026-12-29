import { personalInfo } from './personalInfo.js'

// Netlify sets URL to the site's main address, so a custom domain is picked up on the next deploy.
const url = (process.env.URL ?? 'https://karanxfolio.netlify.app').replace(/\/$/, '')

export const site = {
  url,
  title: `${personalInfo.name} | React Native & React Developer in Surat, India`,
  description:
    'Karan Kava is a Senior React Native, React and Next.js developer in Surat, India, with 3+ years building Android, iOS and web apps. See projects and resume.',
  shareImage: {
    url: '/karan-kava-react-native-developer.png',
    width: 1200,
    height: 630,
    alt: `${personalInfo.name}, ${personalInfo.title}`,
  },
  // From Google Search Console: Settings > Ownership verification > HTML tag. Only the content value.
  googleVerification: 'PqC3EiGmiStT5xcTBaHzqyUZH0SwXtlJmsCsaQ4VRz4',
}
