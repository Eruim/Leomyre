import { ArrowUpRight } from 'lucide-react'
import { identity, socials, type Dictionary } from '@/lib/content'
import { ContactForm } from '@/components/contact-form'
import { CopyEmailButton } from '@/components/copy-email'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { SocialLinks } from '@/components/social-links'

type ContactProps = {
  dict: Dictionary['contact']
  externalSr: string
}

export function Contact({ dict, externalSr }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="on-ink relative overflow-hidden bg-foreground py-20 text-background sm:py-28"
    >
      <div
        aria-hidden="true"
        className="halftone-ink pointer-events-none absolute -right-10 -top-10 size-80 opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <div id="contact-titre">
              <SectionHeading
                dark
                label={dict.label}
                title={dict.title}
                description={dict.description}
              />
            </div>
            <p className="mt-8 text-sm leading-relaxed text-background/60">{identity.address}</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-1 gap-6">
              <ContactForm email={identity.email} labels={dict.form} />

              <div className="rounded-3xl border border-background/15 bg-background/[0.045] p-6 sm:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-background/55">
                  {dict.emailLabel}
                </p>
                <a
                  href={`mailto:${identity.email}`}
                  className="mt-3 block break-all font-display text-[clamp(1.45rem,4.2vw,2.4rem)] font-semibold leading-tight tracking-tight underline decoration-background/25 decoration-2 underline-offset-[10px] transition-colors hover:text-signal hover:decoration-signal"
                >
                  {identity.email}
                </a>

                <div className="mt-5">
                  <CopyEmailButton email={identity.email} labels={dict.copy} />
                </div>

                <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-background/15 pt-7 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                      {dict.phoneLabel}
                    </dt>
                    <dd className="mt-1.5 text-lg font-medium">
                      <a
                        href={identity.phoneHref}
                        className="tabular-nums transition-colors hover:text-signal"
                      >
                        {identity.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                      {dict.locationLabel}
                    </dt>
                    <dd className="mt-1.5 text-lg font-medium">{dict.locationValue}</dd>
                  </div>
                  {socials.length > 0 ? (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                        {dict.socialsLabel}
                      </dt>
                      <dd className="mt-3">
                        <SocialLinks tone="dark" newTabSr={externalSr} />
                      </dd>
                    </div>
                  ) : null}
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                      {dict.cvLabel}
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={identity.cvHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-signal"
                      >
                        {dict.cvDownload}
                        <span className="text-sm font-normal text-background/60">{dict.cvFormat}</span>
                        <span className="sr-only">{externalSr}</span>
                        <ArrowUpRight
                          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
