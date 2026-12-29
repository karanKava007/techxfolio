import ButtonLink from '../components/ButtonLink.jsx'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="shell py-[clamp(5rem,14vw,11rem)]">
      <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
        This page doesn't exist
      </h1>
      <p className="mt-5 mb-8 text-lg text-muted">The link may be old or mistyped.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </div>
  )
}
