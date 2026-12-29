/** Shared section frame: landmark, heading and vertical rhythm. */
export default function Section({ id, title, lead, className = '', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section-space ${className}`}>
      <div className="shell">
        <header className="mb-10 md:mb-14">
          <h2
            id={`${id}-title`}
            className="reveal-title -mb-[0.16em] overflow-clip pb-[0.16em] text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em]"
          >
            <span className="block">{title}</span>
          </h2>
          {lead && <p className="reveal mt-5 max-w-[52ch] text-lg text-muted">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
