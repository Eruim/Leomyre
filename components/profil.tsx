import { interests, profile } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const facts = [
  { label: 'Localisation', value: 'Antananarivo, Madagascar' },
  { label: 'Formation', value: 'Licence informatique — E.S.M.I.A, 2025' },
  { label: 'Spécialités', value: 'Applications web, API REST, bases de données' },
]

export function Profil() {
  return (
    <section id="profil" aria-labelledby="profil-titre" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div id="profil-titre">
              <SectionHeading label="Profil" title="Du besoin métier à la mise en production." />
            </div>

            <Reveal delay={80}>
              <div className="mt-8 flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                <p>
                  Je suis développeur full stack, passionné par la conception et le développement
                  d’applications web performantes. Mon travail commence par comprendre le besoin
                  métier, puis se poursuit par la construction de solutions robustes, côté
                  front-end comme back-end.
                </p>
                <p>
                  J’accorde une attention particulière à la qualité du code, à la stabilité des
                  systèmes et à l’amélioration continue : diagnostiquer, corriger, optimiser.
                  Rigoureux et autonome, je m’intègre facilement dans une équipe et partage
                  volontiers ce que j’apprends.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <aside
              aria-label="Repères"
              className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:mt-16"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
                Repères
              </p>
              <dl className="mt-5 divide-y divide-border">
                {facts.map((fact) => (
                  <div key={fact.label} className="py-4 first:pt-0">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-base font-medium leading-snug">{fact.value}</dd>
                  </div>
                ))}
                <div className="py-4 last:pb-0">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    E-mail
                  </dt>
                  <dd className="mt-1.5 text-base font-medium leading-snug">
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-16 border-t border-border pt-8 sm:mt-20">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Hors code
            </h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
              {interests.map((interest) => (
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
