import { dictionaries, type Locale } from '@/lib/content'
import { Competences } from '@/components/competences'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { Parcours } from '@/components/parcours'
import { Profil } from '@/components/profil'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export function Portfolio({ locale }: { locale: Locale }) {
  const dict = dictionaries[locale]

  return (
    <>
      <SiteHeader dict={dict.header} externalSr={dict.externalSr} />
      <main id="contenu">
        <Hero dict={dict.hero} />
        <Marquee items={dict.marquee} />
        <Profil dict={dict.profil} externalSr={dict.externalSr} />
        <Parcours dict={dict.parcours} />
        <Competences dict={dict.competences} />
        <Contact dict={dict.contact} externalSr={dict.externalSr} />
      </main>
      <SiteFooter dict={dict.footer} role={dict.role} />
    </>
  )
}
