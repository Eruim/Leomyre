import type { CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content'
import { StackViewer } from '@/components/three/stack-viewer'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 md:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <p
              className="intro flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-xs"
              style={delay(0)}
            >
              <span aria-hidden="true" className="dot-pulse size-2 rounded-full bg-primary" />
              Basé à Antananarivo, Madagascar
            </p>

            <h1
              className="intro mt-6 font-display text-[clamp(2.9rem,8.4vw,6rem)] font-bold leading-[0.9] tracking-[-0.035em]"
              style={delay(80)}
            >
              <span className="block">Développeur</span>
              <span className="block">
                Full Stack<span className="text-primary">.</span>
              </span>
            </h1>

            <p
              className="intro mt-5 font-display text-lg font-medium tracking-tight text-foreground/80 sm:text-xl"
              style={delay(160)}
            >
              Sambatriniaina Léomyre Randrianomenjanahary
            </p>

            <p
              className="intro mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
              style={delay(240)}
            >
              Je conçois et développe des applications web complètes : analyse du besoin, API et
              bases de données côté serveur, interfaces réactives côté navigateur, puis maintenance
              et optimisation dans le temps.
            </p>

            <div className="intro mt-8 flex flex-wrap items-center gap-3" style={delay(320)}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-primary"
              >
                Discutons de votre projet
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.cvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground hover:bg-card"
              >
                Voir mon CV
                <span className="sr-only"> (PDF, nouvel onglet)</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <dl
              className="intro mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-border pt-6"
              style={delay(400)}
            >
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Expériences
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold leading-snug sm:text-xl">
                  2 postes
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Diplôme
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold leading-snug sm:text-xl">
                  Licence, 2025
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Stack
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold leading-snug sm:text-xl">
                  React · Python
                </dd>
              </div>
            </dl>
          </div>

          <div className="intro relative mb-6" style={delay(360)}>
            <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-card shadow-[0_36px_70px_-48px_rgba(16,17,20,0.5)]">
              <div
                aria-hidden="true"
                className="halftone pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(115%_95%_at_100%_0%,black,transparent_62%)]"
              />
              <span aria-hidden="true" className="absolute left-4 top-4 size-3 border-l border-t border-foreground/25" />
              <span aria-hidden="true" className="absolute right-4 top-4 size-3 border-r border-t border-foreground/25" />
              <span aria-hidden="true" className="absolute bottom-[4.5rem] left-4 size-3 border-b border-l border-foreground/25" />
              <span aria-hidden="true" className="absolute bottom-[4.5rem] right-4 size-3 border-b border-r border-foreground/25" />

              <StackViewer />

              <div className="relative flex items-center justify-between gap-3 px-5 pb-5 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:px-7 sm:text-[11px]">
                <span>La pile</span>
                <span className="hidden sm:inline">Interface · API · Données · Socle</span>
              </div>
            </div>

            <div className="absolute -top-4 left-8 flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2.5 shadow-[0_14px_30px_-18px_rgba(16,17,20,0.45)]">
              <span aria-hidden="true" className="dot-pulse size-2 rounded-full bg-primary" />
              <span className="text-xs font-medium sm:text-sm">Ouvert aux échanges</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
