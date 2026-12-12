import { Blocks, Globe, LayoutDashboard } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '#/frontend/components/layout/public/Container'
import { Section, SectionHeading } from '#/frontend/components/layout/public/Section'
import type { LandingCopy } from '#/frontend/content/types'
import { useTilt } from '#/frontend/motion'

/** One symbol per kind of work, in the order the copy lists them. */
const SYMBOLS: readonly LucideIcon[] = [Globe, LayoutDashboard, Blocks]

/**
 * What he builds, as three cards with the site's tilt and light. No prices
 * and no "details" link: there are no service pages any more, and the price
 * has its own section a little further down.
 */
export function BuildSection({ copy }: { copy: LandingCopy['build'] }) {
  return (
    <Section id="leistungen">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub} />
        <ul className="m-0 grid list-none gap-5 p-0 lg:grid-cols-3">
          {copy.items.map((item, index) => (
            <BuildCard key={item.name} item={item} Symbol={SYMBOLS[index % SYMBOLS.length]} />
          ))}
        </ul>
      </Container>
    </Section>
  )
}

function BuildCard({ item, Symbol }: { item: LandingCopy['build']['items'][number]; Symbol: LucideIcon }) {
  const tilt = useTilt<HTMLLIElement>()

  return (
    <li
      data-reveal
      data-tilt
      ref={tilt}
      className="surface-card surface-card-hover flex min-w-0 flex-col gap-4 rounded-[1.75rem] p-7"
    >
      <span className="service-symbol" aria-hidden="true">
        <Symbol className="size-5" />
      </span>
      <h3 className="mt-2 text-[1.45rem] font-semibold leading-snug text-foreground">{item.name}</h3>
      <p className="m-0 flex-1 text-sm leading-7 text-foreground/58">{item.body}</p>
      <ul className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
        {item.parts.map((part) => (
          <li
            key={part}
            className="build-part inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-[0.76rem] font-semibold text-foreground/70"
          >
            <span className="size-1.5 rounded-full bg-primary/70" aria-hidden="true" />
            {part}
          </li>
        ))}
      </ul>
    </li>
  )
}
