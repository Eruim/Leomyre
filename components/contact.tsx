import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'
import { CopyEmailButton } from '@/components/copy-email'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Contact() {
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
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <div id="contact-titre">
              <SectionHeading
                dark
                label="Contact"
                title="Parlons de votre projet."
                description="Une application à construire, un site à maintenir, une équipe à rejoindre ? Décrivez-moi le contexte en quelques lignes : je reviens vers vous par e-mail avec des questions concrètes."
              />
            </div>
            <p className="mt-8 text-sm leading-relaxed text-background/60">
              {profile.address}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-background/15 bg-background/[0.045] p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-background/55">
                E-mail
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block break-all font-display text-[clamp(1.45rem,4.2vw,2.4rem)] font-semibold leading-tight tracking-tight underline decoration-background/25 decoration-2 underline-offset-[10px] transition-colors hover:text-signal hover:decoration-signal"
              >
                {profile.email}
              </a>

              <div className="mt-5">
                <CopyEmailButton email={profile.email} />
              </div>

              <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-background/15 pt-7 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                    Téléphone
                  </dt>
                  <dd className="mt-1.5 text-lg font-medium">
                    <a
                      href={profile.phoneHref}
                      className="tabular-nums transition-colors hover:text-signal"
                    >
                      {profile.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                    Localisation
                  </dt>
                  <dd className="mt-1.5 text-lg font-medium">Antananarivo, Madagascar</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-background/55">
                    Curriculum vitæ
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={profile.cvHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-signal"
                    >
                      Télécharger le CV
                      <span className="text-sm font-normal text-background/60">(PDF)</span>
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
