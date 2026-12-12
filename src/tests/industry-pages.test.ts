import { describe, expect, it } from 'vitest'
import { content } from '#/frontend/content/base'
import { INDUSTRY_SLUGS, industryBySlug, industryOrder } from '#/frontend/features/industries/industries'

/**
 * The `/webdesign-erfurt` pages are gone from the site since the one-page
 * landing (`docs/v2/landing.md`, 12 Dec 2026): their addresses move to the
 * home page (`landing-routes.test.ts`). Their copy stays in the repository and
 * in the Dashboard's editor until it is deliberately removed, so it must keep
 * its shape.
 */
describe('the retired /webdesign-erfurt copy', () => {
  it('still knows exactly the four industry slugs', () => {
    expect(industryOrder.map((id) => INDUSTRY_SLUGS[id])).toEqual(['cafes-restaurants', 'friseure', 'praxen', 'handwerk'])
    for (const id of industryOrder) expect(industryBySlug(INDUSTRY_SLUGS[id])).toBe(id)
    expect(industryBySlug('baecker')).toBeUndefined()
  })

  it('gives every industry the same shape in every language, so the editor can reach each field', () => {
    for (const language of ['de', 'en', 'ar'] as const) {
      for (const id of industryOrder) {
        const page = content[language].industries.pages[id]
        expect(page.needs.items.length, `${language} ${id}`).toBeGreaterThan(0)
        expect(page.faq.length, `${language} ${id}`).toBeGreaterThan(0)
      }
    }
  })
})
