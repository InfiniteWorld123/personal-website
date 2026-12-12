import { ArrowRight, Check } from 'lucide-react'
import { Container } from '#/frontend/components/layout/public/Container'
import { Eyebrow, Section } from '#/frontend/components/layout/public/Section'
import { Button } from '#/frontend/components/ui/button'
import type { LandingCopy } from '#/frontend/content/types'

/**
 * The one price the page names — a website, to buy or to rent — and the
 * plain sentence that everything else is priced once it is understood
 * (`docs/v2/landing.md`, 12 Dec 2026). No packages, no tiers.
 */
export function PriceSection({ copy }: { copy: LandingCopy['price'] }) {
  return (
    <Section id="preis">
      <Container>
        <div className="price-panel grid gap-10 rounded-[1.9rem] p-7 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <div className="flex min-w-0 flex-col">
            <Eyebrow data-reveal>{copy.eyebrow}</Eyebrow>
            <h2 data-reveal className="section-title mt-5 text-display-md text-foreground">
              <span className="sr-only">{copy.title}: </span>
              <span className="block">{copy.buy}</span>
              <span className="price-rent block">{copy.rent}</span>
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-base leading-8 text-foreground/62 sm:text-[1.05rem]">
              {copy.rest}
            </p>
            <div data-reveal className="mt-7">
              <Button asChild size="lg" className="rounded-full px-7">
                <a href="#kontakt">
                  {copy.ask}
                  <ArrowRight className="btn-arrow rtl:-scale-x-100" />
                </a>
              </Button>
            </div>
          </div>

          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {copy.points.map((point) => (
              <li data-reveal key={point} className="flex items-start gap-3.5 text-[0.98rem] leading-7 text-foreground/78">
                <span className="price-check" aria-hidden="true">
                  <Check className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
