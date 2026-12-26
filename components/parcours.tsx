import { education, experiences } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Parcours() {
  return (
    <section id="parcours" aria-labelledby="parcours-titre" className="bg-card py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="parcours-titre">
          <SectionHeading
            label="Parcours"
            title="Expériences & formation"
            description="Deux missions qui m’ont appris à livrer, maintenir et faire évoluer des applications web, en lien direct avec les utilisateurs."
          />
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              Expériences
            </h3>

            <ol className="mt-7 border-l border-foreground/15">
              {experiences.map((experience, index) => (
                <li key={`${experience.company}-${experience.role}`} className="relative pb-12 pl-7 last:pb-0 sm:pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[6.5px] top-1.5 size-3 rounded-full border-2 border-card bg-primary"
                  />
                  <Reveal delay={index * 90}>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {experience.period}
                    </p>
                    <h4 className="mt-2.5 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      {experience.role}
                    </h4>
                    <p className="mt-1.5 font-medium text-primary">{experience.company}</p>

                    <ul className="mt-5 flex flex-col gap-2.5">
                      {experience.missions.map((mission) => (
                        <li
                          key={mission}
                          className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.6rem] h-1.5 w-3 shrink-0 rounded-full bg-primary/70"
                          />
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              Formation
            </h3>

            <div className="mt-7 flex flex-col gap-4">
              {education.map((item, index) => (
                <Reveal key={item.degree} delay={index * 100}>
                  <article className="rounded-3xl border border-border bg-background p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-[0_24px_44px_-32px_rgba(16,17,20,0.4)] sm:p-7">
                    <p className="font-display text-sm font-semibold tracking-tight text-primary">
                      {item.year}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight">
                      {item.degree}
                    </h4>
                    {item.field ? (
                      <p className="mt-1.5 font-medium">{item.field}</p>
                    ) : null}
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                      {item.school}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
