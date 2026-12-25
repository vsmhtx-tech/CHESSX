'use client'

import { useState } from 'react'
import { Crown, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '#play', label: 'Play' },
  { href: '#puzzles', label: 'Puzzles' },
  { href: '#stats', label: 'Statistics' },
  { href: '#learn', label: 'Learn' },
]

export function Logo() {
  return (
    <a href="#" className="flex items-center gap-2" aria-label="CHESSX home">
      <Crown className="size-5 text-primary" aria-hidden="true" strokeWidth={1.75} />
      <span className="font-serif text-2xl font-bold tracking-[0.18em] text-foreground">
        CHESS<span className="text-primary">X</span>
      </span>
    </a>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="rounded-md px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Sign in
          </a>
          <a
            href="#play"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Join free
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex size-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-background md:hidden">
          <ul className="flex flex-col px-5 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="flex gap-3 pt-4">
              <a
                href="#"
                className="flex-1 rounded-md border border-border py-2.5 text-center text-sm font-medium text-foreground"
              >
                Sign in
              </a>
              <a
                href="#play"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-primary py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Join free
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
