import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="on-ink border-t border-background/10 bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-background/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {profile.firstName} {profile.displayName} {profile.lastName} — {profile.role}.
        </p>
        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <p>Conçu et codé à Antananarivo.</p>
          <a
            href="#accueil"
            className="inline-flex items-center gap-1.5 rounded-full border border-background/20 px-3.5 py-2 text-xs font-medium text-background transition-colors hover:border-signal hover:text-signal"
          >
            Haut de page
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
