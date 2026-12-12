import { afterEach, describe, expect, it } from 'vitest'
import { content } from '#/frontend/content/base'
import { applyContentOverrides, emptyOverrides } from '#/frontend/content/overrides'
import { languages } from '#/frontend/i18n/language'
import { Route as blogRoute } from '#/frontend/routes/$lang.blog.index'
import { Route as homeRoute } from '#/frontend/routes/$lang.index'
import { Route as languageRoute } from '#/frontend/routes/$lang'
import { Route as workRoute } from '#/frontend/routes/$lang.work.index'
import type { PublishedContent } from '#/shared/types/content.types'

type Head = { meta?: Array<Record<string, unknown> | undefined> }

/** Calls a route's `head()` the way the router does, with only what it reads. */
const runHead = async (route: { options: { head?: unknown } }, context: object): Promise<Head> => {
  const head = route.options.head as ((context: object) => Head | Promise<Head>) | undefined
  return (await head?.(context)) ?? {}
}

const titleOf = (head: Head) => head.meta?.find((tag) => tag && 'title' in tag)?.title

// The home page is the one-page landing now; its title is code-only (below).
const pages = [
  { route: workRoute, section: 'work' },
  { route: blogRoute, section: 'blog' },
] as const

// Nothing applied before a test: the browser starts every page load with the
// code's copy and only the language route's loader data carries the saved one.
afterEach(() => applyContentOverrides(emptyOverrides()))

/**
 * The router builds the head the same way on the server and while the browser
 * hydrates: every match's `head()` in order, parent first, before React
 * renders. The saved title must already be in place when the page's own head
 * runs, or the browser replaces the server's title with the code's one.
 */
describe('page titles from saved content', () => {
  it('use the saved title and description on every page and in every language', async () => {
    const published: PublishedContent = { de: {}, en: {}, ar: {}, shared: {} }

    for (const language of languages) {
      for (const { section } of pages) {
        published[language][`${section}.meta.title`] = `Saved ${section} title (${language})`
        published[language][`${section}.meta.description`] = `Saved ${section} description (${language})`
      }
    }

    for (const language of languages) {
      for (const { route, section } of pages) {
        const params = { lang: language }
        await runHead(languageRoute, { params, loaderData: { published, beacon: null } })
        const head = await runHead(route, { params, loaderData: undefined, match: { search: {} } })

        expect(titleOf(head)).toBe(`Saved ${section} title (${language})`)
        expect(head.meta).toContainEqual({ name: 'description', content: `Saved ${section} description (${language})` })
      }
    }
  })

  it('keep the code’s title for a page whose title was never saved', async () => {
    const published: PublishedContent = { de: { 'blog.meta.title': 'Nur der Blog' }, en: {}, ar: {}, shared: {} }

    await runHead(languageRoute, { params: { lang: 'de' }, loaderData: { published, beacon: null } })

    expect(titleOf(await runHead(workRoute, { params: { lang: 'de' }, match: { search: {} } }))).toBe(content.de.work.meta.title)
  })

  it('follow a newly saved title on the next page load', async () => {
    const first: PublishedContent = { de: { 'work.meta.title': 'Erster Titel' }, en: {}, ar: {}, shared: {} }
    const second: PublishedContent = { de: { 'work.meta.title': 'Zweiter Titel' }, en: {}, ar: {}, shared: {} }
    const params = { lang: 'de' }

    await runHead(languageRoute, { params, loaderData: { published: first, beacon: null } })
    expect(titleOf(await runHead(workRoute, { params, match: { search: {} } }))).toBe('Erster Titel')

    await runHead(languageRoute, { params, loaderData: { published: second, beacon: null } })
    expect(titleOf(await runHead(workRoute, { params, match: { search: {} } }))).toBe('Zweiter Titel')
  })

  /*
   * The Dashboard still holds saved `home.*` titles describing the retired
   * packages ("Webdesign aus Erfurt", "Feste Paketpreise"). The one-page
   * landing reads its own copy, so none of that can reach its head.
   */
  it('gives the home page the one-page landing’s title, whatever was saved for the old home page', async () => {
    for (const language of languages) {
      const published: PublishedContent = { de: {}, en: {}, ar: {}, shared: {} }
      published[language]['home.meta.title'] = 'Webdesign aus Erfurt'
      published[language]['home.meta.description'] = 'Feste Paketpreise'
      const params = { lang: language }

      await runHead(languageRoute, { params, loaderData: { published, beacon: null } })
      const head = await runHead(homeRoute, { params })

      expect(titleOf(head)).toBe(content[language].landing.meta.title)
      expect(head.meta).toContainEqual({ name: 'description', content: content[language].landing.meta.description })
    }
  })
})
