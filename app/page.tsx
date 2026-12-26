import { Competences } from '@/components/competences'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { Parcours } from '@/components/parcours'
import { Profil } from '@/components/profil'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <Hero />
        <Marquee />
        <Profil />
        <Parcours />
        <Competences />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
