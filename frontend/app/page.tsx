import { Hero } from '@/components/hero'
import { PuzzlesSection } from '@/components/puzzles-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StatsSection } from '@/components/stats-section'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PuzzlesSection />
        <StatsSection />
      </main>
      <SiteFooter />
    </>
  )
}
