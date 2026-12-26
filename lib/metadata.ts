import type { Metadata } from 'next'
import { dictionaries, identity, type Locale } from '@/lib/content'

function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  return host ? `https://${host}` : 'http://localhost:3000'
}

export function buildMetadata(locale: Locale): Metadata {
  const dict = dictionaries[locale]
  const path = locale === 'fr' ? '/' : '/en'

  return {
    metadataBase: new URL(siteUrl()),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: `${identity.firstName} ${identity.displayName} ${identity.lastName}` }],
    creator: `${identity.displayName} ${identity.lastName}`,
    alternates: {
      canonical: path,
      languages: {
        'fr-FR': '/',
        'en-US': '/en',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      locale: dict.meta.ogLocale,
      alternateLocale: locale === 'fr' ? ['en_US'] : ['fr_FR'],
      url: path,
      siteName: dict.meta.siteName,
      title: dict.meta.title,
      description: dict.meta.ogDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.ogDescription,
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    },
  }
}
