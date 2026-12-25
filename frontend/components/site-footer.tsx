import { Logo } from '@/components/site-header'

const LINKS = ['Play', 'Puzzles', 'Learn', 'Tournaments', 'Support']

export function SiteFooter() {
  return (
    <footer id="learn" className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-sm text-muted-foreground">Think strategically. Play fearlessly.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {LINKS.map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-xs text-muted-foreground">© 2026 CHESSX</p>
      </div>
    </footer>
  )
}
