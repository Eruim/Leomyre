'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { identity, type Dictionary } from '@/lib/content'
import { SocialLinks } from '@/components/social-links'

type SiteHeaderProps = {
  dict: Dictionary['header']
  externalSr: string
}

export function SiteHeader({ dict, externalSr }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        solid
          ? 'border-b border-border bg-background/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#accueil"
          className="group flex items-center gap-2.5"
          aria-label={dict.homeAria}
          onClick={() => setOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-[7px] bg-primary font-display text-base font-bold leading-none text-primary-foreground transition-transform duration-300 group-hover:-rotate-6">
            L
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            {identity.displayName}
          </span>
        </a>

        <nav aria-label={dict.primaryNavAria} className="hidden items-center gap-6 md:flex xl:gap-8">
          {dict.items.slice(0, 3).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-sm font-medium text-foreground/80 transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href={dict.langSwitch.href}
            hrefLang={dict.langSwitch.lang}
            lang={dict.langSwitch.lang}
            aria-label={dict.langSwitch.aria}
            className="inline-flex h-9 min-w-10 items-center justify-center rounded-full border border-foreground/15 px-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
          >
            {dict.langSwitch.code}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-primary"
          >
            {dict.contactCta}
          </a>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-foreground/15 text-foreground transition-colors hover:border-foreground md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? dict.closeMenu : dict.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label={dict.mobileNavAria}
          className="border-t border-border bg-background md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {dict.items.map((item, index) => (
              <li key={item.href} className={index > 0 ? 'border-t border-border' : ''}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight"
                >
                  {item.label}
                  <span aria-hidden="true" className="font-sans text-sm text-primary">
                    &#8599;
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-4 sm:px-8">
            <a
              href={`mailto:${identity.email}`}
              className="text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4"
            >
              {identity.email}
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <SocialLinks tone="light" newTabSr={externalSr} />
              <a
                href={dict.langSwitch.href}
                hrefLang={dict.langSwitch.lang}
                lang={dict.langSwitch.lang}
                aria-label={dict.langSwitch.aria}
                className="inline-flex h-10 min-w-12 items-center justify-center rounded-full border border-foreground/15 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:border-foreground hover:text-foreground"
              >
                {dict.langSwitch.code}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
