import { skillGroups } from '@/lib/content'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Competences() {
  return (
    <section id="competences" aria-labelledby="competences-titre" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="competences-titre">
          <SectionHeading
            label="Compétences"
            title="Une stack pensée pour livrer de bout en bout."
            description="De la maquette à la base de données, avec les outils et la méthode qui vont avec."
          />
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col border-t-2 border-foreground pt-5">
                <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[15px] leading-snug">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
