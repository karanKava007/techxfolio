/** A large quote between sections. Its words light up as it scrolls into view. */
export default function Quote({ text, author }) {
  const words = text.split(' ')

  return (
    <figure className="shell py-[clamp(4rem,9vw,8rem)]">
      <blockquote className="quote max-w-[24ch] text-[clamp(2rem,5.4vw,4.5rem)] leading-[1.08] font-semibold tracking-[-0.045em]">
        <p>
          {words.map((word, i) => (
            <span key={i} className="quote-word" style={{ '--p': i / words.length }}>
              {word}{' '}
            </span>
          ))}
        </p>
      </blockquote>
      <figcaption className="reveal mt-6 font-semibold text-blue md:text-lg">{author}</figcaption>
    </figure>
  )
}
