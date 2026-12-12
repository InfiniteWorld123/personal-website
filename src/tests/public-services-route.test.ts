import { describe, expect, it } from 'vitest'
import { Route as contactRoute } from '#/frontend/routes/$lang.contact'
import { Route as servicesRoute } from '#/frontend/routes/$lang.services.index'

/**
 * `/services` and `/contact` only move to the home page now
 * (`docs/v2/landing.md`), but old links still carry `?plan=`, `?page=` and
 * `?package=`. The addresses keep reading them the way they always did, so
 * such a link is never rejected before it is moved.
 */

type Search = Record<string, unknown>
const searchOf = (route: { options: { validateSearch?: unknown } }, input: Search) =>
  (route.options.validateSearch as (search: Search) => Search)(input)

describe('?plan= on /services', () => {
  it('reads kaufen, raten and mieten', () => {
    expect(searchOf(servicesRoute, { plan: 'mieten' })).toEqual({ page: undefined, plan: 'mieten' })
    expect(searchOf(servicesRoute, { plan: 'raten' })).toEqual({ page: undefined, plan: 'raten' })
  })

  it('does not write the default back into the address', () => {
    expect(searchOf(servicesRoute, { plan: 'kaufen' })).toEqual({ page: undefined, plan: undefined })
    expect(searchOf(servicesRoute, {})).toEqual({ page: undefined, plan: undefined })
  })

  it('treats anything else as the default instead of an error', () => {
    for (const plan of ['rent', 'MIETEN', '', 7, ['mieten'], null]) {
      expect(searchOf(servicesRoute, { plan }), String(plan)).toEqual({ page: undefined, plan: undefined })
    }
  })

  it('keeps the page and the plan apart', () => {
    expect(searchOf(servicesRoute, { page: '3', plan: 'raten' })).toEqual({ page: 3, plan: 'raten' })
    expect(searchOf(servicesRoute, { page: 1, plan: 'mieten' })).toEqual({ page: undefined, plan: 'mieten' })
  })
})

describe('?package= and ?plan= on /contact', () => {
  it('keeps a package address and a plan', () => {
    expect(searchOf(contactRoute, { package: 'gefunden-werden', plan: 'mieten' })).toEqual({
      package: 'gefunden-werden',
      plan: 'mieten',
    })
  })

  it('drops what is not a package address or a plan, rather than rejecting the page', () => {
    expect(searchOf(contactRoute, { package: '<script>', plan: 'bitcoin' })).toEqual({ package: undefined, plan: 'kaufen' })
    expect(searchOf(contactRoute, { package: 'x'.repeat(81) })).toEqual({ package: undefined, plan: undefined })
    expect(searchOf(contactRoute, { package: ['a'] })).toEqual({ package: undefined, plan: undefined })
    expect(searchOf(contactRoute, {})).toEqual({ package: undefined, plan: undefined })
  })
})
