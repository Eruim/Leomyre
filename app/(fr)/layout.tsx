import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { RootDocument } from '@/components/root-document'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata('fr')

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#f4f2ec',
}

export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="fr">{children}</RootDocument>
}
