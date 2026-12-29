const variants = {
  primary: 'bg-action text-white hover:bg-[#1f50d6]',
  secondary: 'border border-line-strong text-ink hover:border-blue hover:bg-base-700',
}

export default function ButtonLink({ variant = 'primary', external = false, children, ...props }) {
  return (
    <a
      className={`group/button inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5 font-semibold transition duration-200 active:scale-[0.97] ${variants[variant]}`}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}
