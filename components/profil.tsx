import Image from 'next/image'
import { identity, socials, type Dictionary } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { SocialLinks } from '@/components/social-links'

type ProfilProps = {
  dict: Dictionary['profil']
  externalSr: string
}

export function Profil({ dict, externalSr }: ProfilProps) {
  return (
    <section id="profil" aria-labelledby="profil-titre" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div id="profil-titre">
              <SectionHeading label={dict.label} title={dict.title} />
            </div>

            <Reveal delay={80}>
              <div className="mt-8 flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                {dict.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <aside
              aria-label={dict.asideAria}
              className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:mt-16"
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                {identity.photo ? (
                  <Image
                    src={identity.photo}
                    alt={dict.photoAlt}
                    width={160}
                    height={160}
                    className="size-20 shrink-0 rounded-2xl object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-20 shrink-0 place-items-center rounded-2xl bg-primary font-display text-2xl font-bold leading-none text-primary-foreground"
                  >
                    {identity.initials}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="break-words font-display text-lg font-semibold leading-tight tracking-tight">
                    {identity.displayName} {identity.lastName}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-muted-foreground">{dict.identityMeta}</p>
                </div>
              </div>

              <p className="mt-7 border-t border-border pt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                {dict.asideLabel}
              </p>
              <dl className="mt-4 divide-y divide-border">
                {dict.facts.map((fact) => (
                  <div key={fact.label} className="py-4 first:pt-0">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-base font-medium leading-snug">{fact.value}</dd>
                  </div>
                ))}
                <div className="py-4">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {dict.emailLabel}
                  </dt>
                  <dd className="mt-1.5 text-base font-medium leading-snug">
                    <a
                      href={`mailto:${identity.email}`}
                      className="break-all text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {identity.email}
                    </a>
                  </dd>
                </div>
                {socials.length > 0 ? (
                  <div className="py-4 last:pb-0">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {dict.socialsLabel}
                    </dt>
                    <dd className="mt-3">
                      <SocialLinks tone="light" newTabSr={externalSr} />
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-16 border-t border-border pt-8 sm:mt-20">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {dict.beyondTitle}
            </h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
              {dict.interests.map((interest) => (
                <li key={interest.title}>
                  <h4 className="font-display text-xl font-semibold tracking-tight">
                    {interest.title}
                  </h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                    {interest.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
