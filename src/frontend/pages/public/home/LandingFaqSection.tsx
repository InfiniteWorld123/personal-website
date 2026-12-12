import { Container } from '#/frontend/components/layout/public/Container'
import { Section, SectionHeading } from '#/frontend/components/layout/public/Section'
import type { LandingCopy } from '#/frontend/content/types'
import { HomeFaqItem } from './HomeFaqSection'

/**
 * The questions people really ask, answered in the owner's voice: what he
 * does not do is said as plainly as what he does. The heading stays in view
 * beside the list on wide screens; on a phone it simply comes first.
 */
export function LandingFaqSection({ copy }: { copy: LandingCopy['faq'] }) {
  return (
    <Section id="fragen">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub} />
        </div>
        <div className="border-border/60 border-y">
          {copy.items.map((item) => (
            <HomeFaqItem key={item.question} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
