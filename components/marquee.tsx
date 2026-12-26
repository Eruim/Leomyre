import { techMarquee } from '@/lib/content'

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-y border-foreground/10 bg-foreground py-4 text-background"
    >
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {techMarquee.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="flex items-center font-display text-lg font-medium tracking-tight sm:text-xl"
              >
                <span className="px-5 sm:px-7">{item}</span>
                <span className="text-signal">/</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
