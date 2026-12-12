import { redirect } from '@tanstack/react-router'
import type { LandingAnchor } from '#/frontend/content/types'
import { defaultLanguage, isLanguage } from '#/frontend/i18n/language'

/**
 * The pages the one-page landing replaced (`docs/v2/landing.md`): Services,
 * About, FAQ, Stack, Contact and the "Webdesign Erfurt" pages. Each address
 * still answers, with a permanent move to the section of the home page that
 * now holds what it used to say, so old links, bookmarks and search results
 * keep working and search engines transfer them to the home page.
 */
export const toLanding = (lang: string, section?: LandingAnchor) =>
  redirect({
    to: '/$lang',
    params: { lang: isLanguage(lang) ? lang : defaultLanguage },
    ...(section ? { hash: section } : {}),
    statusCode: 301,
  })
