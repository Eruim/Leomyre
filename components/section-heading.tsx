type SectionHeadingProps = {
  label: string
  title: string
  description?: string
  dark?: boolean
}

export function SectionHeading({ label, title, description, dark = false }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p
        className={[
          'flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] sm:text-xs',
          dark ? 'text-signal' : 'text-primary',
        ].join(' ')}
      >
        <span aria-hidden="true" className={['h-px w-7', dark ? 'bg-signal' : 'bg-primary'].join(' ')} />
        {label}
      </p>
      <h2
        className={[
          'mt-4 font-display text-[clamp(2rem,5.4vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-balance',
          dark ? 'text-background' : 'text-foreground',
        ].join(' ')}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            'mt-5 text-base leading-relaxed text-pretty sm:text-lg',
            dark ? 'text-background/70' : 'text-muted-foreground',
          ].join(' ')}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
