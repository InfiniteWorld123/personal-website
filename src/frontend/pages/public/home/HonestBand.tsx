import { Container } from '#/frontend/components/layout/public/Container'
import type { LandingCopy } from '#/frontend/content/types'
import { SplitWords, useReveal } from '#/frontend/motion'

/**
 * "I am a developer, not a salesman." The page's one full-width colour band,
 * right under the opening: the owner's own sentence, kept because it is true
 * of him (`docs/v2/landing.md`). The hero's dot grid carries over into it in
 * white, so the band reads as part of the same surface, not as an ad.
 */
export function HonestBand({ copy }: { copy: LandingCopy['honest'] }) {
  const ref = useReveal<HTMLElement>()

  return (
    <section ref={ref} data-reveal-scope="" className="honest-band">
      <Container className="honest-band-inner">
        <h2 className="section-title text-display-md text-white">
          <SplitWords text={copy.title} />
        </h2>
        <p data-reveal className="m-0 max-w-xl text-base leading-8 text-white/88 sm:text-[1.1rem]">
          {copy.body}
        </p>
      </Container>
    </section>
  )
}
