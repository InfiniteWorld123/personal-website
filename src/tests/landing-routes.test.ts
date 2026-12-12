import { describe, expect, it } from 'vitest'
import { content } from '#/frontend/content/base'
import { languages } from '#/frontend/i18n/language'
import { Route as aboutRoute } from '#/frontend/routes/$lang.about'
import { Route as contactRoute } from '#/frontend/routes/$lang.contact'
import { Route as faqRoute } from '#/frontend/routes/$lang.faq'
import { Route as homeRoute } from '#/frontend/routes/$lang.index'
import { Route as serviceRoute } from '#/frontend/routes/$lang.services.$slug'
import { Route as servicesRoute } from '#/frontend/routes/$lang.services.index'
import { Route as stackRoute } from '#/frontend/routes/$lang.stack'
import { Route as industryRoute } from '#/frontend/routes/$lang.webdesign-erfurt.$industry'
import { Route as hubRoute } from '#/frontend/routes/$lang.webdesign-erfurt.index'
import { buildSitemap, sitemapPages } from '#/frontend/routes/sitemap[.]xml'

/**
 * The one-page landing (`docs/v2/landing.md`, approved 12 Dec 2026): the
 * pages it replaced answer with a permanent move to the home page — to the
 * section that now says what they used to — and nothing announces them any
 * more.
 */

type Redirect = { to?: string; params?: { lang?: string }; hash?: string; statusCode?: number }
type Head = { meta?: Array<Record<string, unknown> | undefined>; scripts?: Array<{ children?: string } | undefined> }

/** Runs a route's `beforeLoad` and returns what it threw, in the router's own redirect shape. */
const movedBy = (route: { options: { beforeLoad?: unknown } }, params: Record<string, string>): Redirect => {
  const beforeLoad = route.options.beforeLoad as (context: { params: Record<string, string> }) => unknown

  try {
    beforeLoad({ params })
  } catch (thrown) {
    const value = thrown as { options?: Redirect } & Redirect
    return value.options ?? value
  }

  throw new Error('the route did not move')
}

const retired = [
  { name: '/services', route: servicesRoute, params: {}, hash: 'leistungen' },
  { name: '/services/$slug', route: serviceRoute, params: { slug: 'gefunden-werden' }, hash: 'leistungen' },
  { name: '/contact', route: contactRoute, params: {}, hash: 'kontakt' },
  { name: '/faq', route: faqRoute, params: {}, hash: 'fragen' },
  { name: '/about', route: aboutRoute, params: {}, hash: undefined },
  { name: '/stack', route: stackRoute, params: {}, hash: undefined },
  { name: '/webdesign-erfurt', route: hubRoute, params: {}, hash: undefined },
  { name: '/webdesign-erfurt/$industry', route: industryRoute, params: { industry: 'friseure' }, hash: undefined },
] as const

describe('the pages the one-page landing replaced', () => {
  it.each(retired)('$name moves permanently to its section of the home page', ({ route, params, hash }) => {
    for (const language of languages) {
      const moved = movedBy(route, { lang: language, ...params })

      expect(moved.statusCode).toBe(301)
      expect(moved.to).toBe('/$lang')
      expect(moved.params?.lang).toBe(language)
      expect(moved.hash).toBe(hash)
    }
  })

  it('sends an unknown language to the German home page rather than to a broken address', () => {
    expect(movedBy(contactRoute, { lang: 'fr' }).params?.lang).toBe('de')
  })

  it('leaves them out of the sitemap, and keeps every page that still exists', () => {
    const xml = buildSitemap(sitemapPages(['/', '/work', '/blog', '/booking', '/impressum', '/datenschutz']))

    for (const path of ['/services', '/about', '/faq', '/stack', '/contact', '/webdesign-erfurt']) {
      expect(xml, path).not.toContain(`https://yamanwarda.de/de${path}<`)
    }
    for (const language of languages) expect(xml).toContain(`<loc>https://yamanwarda.de/${language}</loc>`)
  })
})

describe('the home page’s search data', () => {
  const graphOf = async (language: string) => {
    const head = (await (homeRoute.options.head as (context: object) => Head | Promise<Head>)({ params: { lang: language } })) ?? {}
    return JSON.parse(head.scripts?.[0]?.children ?? '{}')['@graph'] as Array<Record<string, any>>
  }

  it('offers the website from 1.000 € or 35 € a month, and the rest without a price', async () => {
    for (const language of languages) {
      const graph = await graphOf(language)
      const business = graph.find((node) => node['@type'] === 'ProfessionalService')!
      const offers = business.makesOffer as Array<Record<string, any>>
      const [website, system, platform] = content[language].landing.build.items

      expect(business.priceRange).toBe('€1000+')
      expect(offers.find((offer) => offer.name === website.name)!.priceSpecification).toMatchObject({ minPrice: 1000, priceCurrency: 'EUR' })
      expect(offers.find((offer) => offer.priceSpecification?.unitCode === 'MON')!.priceSpecification).toMatchObject({
        '@type': 'UnitPriceSpecification',
        minPrice: 35,
      })
      for (const item of [system, platform]) {
        expect(offers.find((offer) => offer.name === item.name)!.priceSpecification, item.name).toBeUndefined()
      }
      for (const offer of offers) expect(offer.url).toBe(`https://yamanwarda.de/${language}#leistungen`)
    }
  })

  it('names no retired package, price or page', async () => {
    const text = JSON.stringify(await graphOf('de'))

    for (const retiredWord of ['Gefunden werden', 'Vertrauen gewinnen', '999', '1499', '/services', '/about']) {
      expect(text, retiredWord).not.toContain(retiredWord)
    }
  })
})
