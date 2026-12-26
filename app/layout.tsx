import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Léomyre Randrianomenjanahary — Développeur Full Stack à Antananarivo',
  description:
    'Portfolio de Sambatriniaina Léomyre Randrianomenjanahary, développeur full stack à Antananarivo : React, Next.js, TypeScript, Python, Django, API REST et bases de données.',
  keywords: [
    'développeur full stack',
    'Antananarivo',
    'Madagascar',
    'React',
    'Next.js',
    'TypeScript',
    'Python',
    'Django',
    'API REST',
    'portfolio',
  ],
  authors: [{ name: 'Sambatriniaina Léomyre Randrianomenjanahary' }],
  creator: 'Léomyre Randrianomenjanahary',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Léomyre — Développeur Full Stack',
    title: 'Léomyre Randrianomenjanahary — Développeur Full Stack',
    description:
      'Développement d’applications web complètes : interfaces React et Next.js, API Python et Django, bases de données relationnelles.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Léomyre Randrianomenjanahary — Développeur Full Stack',
    description:
      'Développement d’applications web complètes : interfaces React et Next.js, API Python et Django, bases de données relationnelles.',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#f4f2ec',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${geist.variable} ${bricolage.variable} bg-background`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-background"
        >
          Aller au contenu
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
