import { content } from '#/frontend/content/base'
import { readContentPath } from '#/frontend/content/content-path'
import { site } from '#/frontend/content/site'
import {
  CONTENT_LIMITS,
  type ContentFieldDefinition,
  type ContentFormat,
  type ContentKind,
  type ContentLanguage,
  type ContentLink,
  type ContentSlot,
  type ContentValue,
} from '../../contracts/content.contract'

/**
 * The release registry: every static field the Dashboard may edit.
 *
 * Written out by hand, key by key, on purpose. `docs/v2/content.md`: "A newly
 * added public field is not automatically editable until the release registry
 * intentionally includes it." A list derived from the content tree would make
 * a new string editable the moment it existed; here a new string stays
 * code-only until somebody adds a line below.
 *
 * The defaults — what **Original** restores — are the wording the release
 * ships in `src/frontend/content/{de,en,ar}.ts` and `site.ts`.
 *
 * What is deliberately absent, and why:
 *
 * - `services.items.*`, `home.services.cards.*` and `price.*` belong to
 *   Services V2, projects to Projects V2, articles to Blog V2. The same
 *   service text or price must never be editable in two modules.
 * - Route destinations, navigation labels bound to routes, form microcopy and
 *   small interface words ("load more", "back").
 */

type Entry = readonly [key: string, kind: ContentKind]

const COPY: readonly Entry[] = [

  // landing: the one-page home since 12 Dec 2026 (`docs/v2/landing.md`).
  // Menu labels, the footer's small headings and the hidden price heading stay
  // code-only, like every other label bound to a route or read only aloud.
  ['landing.meta.title', 'text'],
  ['landing.meta.description', 'longText'],
  ['landing.hero.chip', 'text'],
  ['landing.hero.greeting', 'text'],
  ['landing.hero.prefix', 'text'],
  ['landing.hero.typed[]', 'list'],
  ['landing.hero.staticLine', 'text'],
  ['landing.hero.headline', 'text'],
  ['landing.hero.sub', 'longText'],
  ['landing.hero.write', 'text'],
  ['landing.hero.whatsapp', 'text'],
  ['landing.hero.book', 'text'],
  ['landing.hero.availability', 'text'],
  ['landing.honest.title', 'text'],
  ['landing.honest.body', 'longText'],
  ['landing.build.eyebrow', 'text'],
  ['landing.build.title', 'text'],
  ['landing.build.sub', 'longText'],
  ['landing.build.items.0.name', 'text'],
  ['landing.build.items.0.body', 'longText'],
  ['landing.build.items.0.parts[]', 'list'],
  ['landing.build.items.1.name', 'text'],
  ['landing.build.items.1.body', 'longText'],
  ['landing.build.items.1.parts[]', 'list'],
  ['landing.build.items.2.name', 'text'],
  ['landing.build.items.2.body', 'longText'],
  ['landing.build.items.2.parts[]', 'list'],
  ['landing.work.eyebrow', 'text'],
  ['landing.work.title', 'text'],
  ['landing.work.sub', 'longText'],
  ['landing.price.eyebrow', 'text'],
  ['landing.price.buy', 'text'],
  ['landing.price.rent', 'text'],
  ['landing.price.rest', 'longText'],
  ['landing.price.points[]', 'list'],
  ['landing.price.ask', 'text'],
  ['landing.process.eyebrow', 'text'],
  ['landing.process.title', 'text'],
  ['landing.process.sub', 'longText'],
  ['landing.process.steps.0.title', 'text'],
  ['landing.process.steps.0.body', 'longText'],
  ['landing.process.steps.1.title', 'text'],
  ['landing.process.steps.1.body', 'longText'],
  ['landing.process.steps.2.title', 'text'],
  ['landing.process.steps.2.body', 'longText'],
  ['landing.process.steps.3.title', 'text'],
  ['landing.process.steps.3.body', 'longText'],
  ['landing.faq.eyebrow', 'text'],
  ['landing.faq.title', 'text'],
  ['landing.faq.sub', 'longText'],
  ['landing.faq.items.0.question', 'text'],
  ['landing.faq.items.0.answer', 'longText'],
  ['landing.faq.items.1.question', 'text'],
  ['landing.faq.items.1.answer', 'longText'],
  ['landing.faq.items.2.question', 'text'],
  ['landing.faq.items.2.answer', 'longText'],
  ['landing.faq.items.3.question', 'text'],
  ['landing.faq.items.3.answer', 'longText'],
  ['landing.faq.items.4.question', 'text'],
  ['landing.faq.items.4.answer', 'longText'],
  ['landing.faq.items.5.question', 'text'],
  ['landing.faq.items.5.answer', 'longText'],
  ['landing.blog.eyebrow', 'text'],
  ['landing.blog.title', 'text'],
  ['landing.blog.sub', 'longText'],
  ['landing.contact.eyebrow', 'text'],
  ['landing.contact.title', 'text'],
  ['landing.contact.sub', 'longText'],
  ['landing.contact.other', 'text'],
  ['landing.contact.whatsapp', 'text'],
  ['landing.footer.tagline', 'longText'],

  // shell. The header button, the old footer tagline, location, e-mail label
  // and link heading left on 12 Dec 2026: the new header and footer read the
  // landing copy, so those five no longer appear anywhere. Saved wording for
  // them stays in the database, unused.
  ['shell.footer.builtWith', 'longText'],

  // home, services, about, contact, faq, stack and industries below were
  // replaced by the landing on 12 Dec 2026 and now move to it. They stay
  // editable, named "not shown" in the editor, until the owner decides to
  // remove them.

  // home
  ['home.meta.title', 'text'],
  ['home.meta.description', 'longText'],
  ['home.hero.eyebrow', 'text'],
  ['home.hero.greeting', 'text'],
  ['home.hero.prefix', 'text'],
  ['home.hero.typed[]', 'list'],
  ['home.hero.staticLine', 'text'],
  ['home.hero.headline', 'text'],
  ['home.hero.sub', 'longText'],
  ['home.hero.cta', 'text'],
  ['home.hero.secondary', 'text'],
  ['home.hero.availability', 'text'],
  ['home.story.eyebrow', 'text'],
  ['home.story.title', 'text'],
  ['home.story.sub', 'longText'],
  ['home.story.steps.0.label', 'text'],
  ['home.story.steps.0.title', 'text'],
  ['home.story.steps.0.body', 'longText'],
  ['home.story.steps.1.label', 'text'],
  ['home.story.steps.1.title', 'text'],
  ['home.story.steps.1.body', 'longText'],
  ['home.story.steps.2.label', 'text'],
  ['home.story.steps.2.title', 'text'],
  ['home.story.steps.2.body', 'longText'],
  ['home.story.demo.caption', 'text'],
  ['home.story.demo.project', 'text'],
  ['home.story.demo.notes[]', 'list'],
  ['home.story.demo.navigation[]', 'list'],
  ['home.story.demo.request', 'text'],
  ['home.story.demo.appointment', 'text'],
  ['home.story.demo.confirmed', 'text'],
  ['home.story.demo.action', 'text'],
  ['home.services.eyebrow', 'text'],
  ['home.services.title', 'text'],
  ['home.services.sub', 'longText'],
  ['home.work.eyebrow', 'text'],
  ['home.work.title', 'text'],
  ['home.work.sub', 'longText'],
  ['home.process.eyebrow', 'text'],
  ['home.process.title', 'text'],
  ['home.process.sub', 'longText'],
  ['home.process.steps.0.title', 'text'],
  ['home.process.steps.0.body', 'longText'],
  ['home.process.steps.1.title', 'text'],
  ['home.process.steps.1.body', 'longText'],
  ['home.process.steps.2.title', 'text'],
  ['home.process.steps.2.body', 'longText'],
  ['home.process.steps.3.title', 'text'],
  ['home.process.steps.3.body', 'longText'],
  ['home.fit.eyebrow', 'text'],
  ['home.fit.title', 'text'],
  ['home.fit.forTitle', 'text'],
  ['home.fit.forItems[]', 'list'],
  ['home.fit.notForTitle', 'text'],
  ['home.fit.notForItems[]', 'list'],
  ['home.fit.honesty', 'longText'],
  ['home.about.eyebrow', 'text'],
  ['home.about.title', 'text'],
  ['home.about.body', 'longText'],
  ['home.about.link', 'text'],
  ['home.cta.title', 'text'],
  ['home.cta.body', 'longText'],
  ['home.cta.button', 'text'],
  ['home.cta.alt', 'text'],

  // services
  ['services.meta.title', 'text'],
  ['services.meta.description', 'longText'],
  ['services.eyebrow', 'text'],
  ['services.title', 'text'],
  ['services.intro', 'longText'],
  ['services.shared.title', 'text'],
  ['services.shared.items.0.title', 'text'],
  ['services.shared.items.0.body', 'longText'],
  ['services.shared.items.1.title', 'text'],
  ['services.shared.items.1.body', 'longText'],
  ['services.shared.items.2.title', 'text'],
  ['services.shared.items.2.body', 'longText'],
  ['services.shared.items.3.title', 'text'],
  ['services.shared.items.3.body', 'longText'],
  ['services.shared.faqLink', 'text'],
  ['services.shared.industriesLink', 'text'],
  ['services.packages.eyebrow', 'text'],
  ['services.packages.title', 'text'],
  ['services.packages.sub', 'longText'],
  ['services.packages.note', 'longText'],
  ['services.packages.cta', 'text'],
  ['services.packages.details', 'text'],
  ['services.others.title', 'text'],
  ['services.others.sub', 'longText'],
  ['services.pricing.rentIncludes', 'text'],
  ['services.pricing.taxNote', 'longText'],
  ['services.cta.title', 'text'],
  ['services.cta.body', 'longText'],
  ['services.cta.button', 'text'],

  // about
  ['about.meta.title', 'longText'],
  ['about.meta.description', 'longText'],
  ['about.eyebrow', 'text'],
  ['about.title', 'text'],
  ['about.intro', 'longText'],
  ['about.story.title', 'text'],
  ['about.story.chapters.0.title', 'text'],
  ['about.story.chapters.0.paragraphs[]', 'list'],
  ['about.story.chapters.1.title', 'text'],
  ['about.story.chapters.1.paragraphs[]', 'list'],
  ['about.story.chapters.2.title', 'text'],
  ['about.story.chapters.2.paragraphs[]', 'list'],
  ['about.method.title', 'text'],
  ['about.method.items.0.title', 'text'],
  ['about.method.items.0.body', 'longText'],
  ['about.method.items.1.title', 'text'],
  ['about.method.items.1.body', 'longText'],
  ['about.method.items.2.title', 'text'],
  ['about.method.items.2.body', 'longText'],
  ['about.method.items.3.title', 'text'],
  ['about.method.items.3.body', 'longText'],
  ['about.expect.title', 'text'],
  ['about.expect.intro', 'longText'],
  ['about.expect.items.0.title', 'text'],
  ['about.expect.items.0.body', 'longText'],
  ['about.expect.items.1.title', 'text'],
  ['about.expect.items.1.body', 'longText'],
  ['about.expect.items.2.title', 'text'],
  ['about.expect.items.2.body', 'longText'],
  ['about.expect.items.3.title', 'text'],
  ['about.expect.items.3.body', 'longText'],
  ['about.platform.title', 'text'],
  ['about.platform.body', 'longText'],
  ['about.platform.link', 'text'],
  ['about.portraitAlt', 'text'],
  ['about.cta.title', 'text'],
  ['about.cta.body', 'longText'],
  ['about.cta.button', 'text'],
  ['about.cta.alt', 'text'],

  // work
  ['work.meta.title', 'text'],
  ['work.meta.description', 'longText'],
  ['work.eyebrow', 'text'],
  ['work.title', 'text'],
  ['work.intro', 'longText'],

  // blog
  ['blog.meta.title', 'text'],
  ['blog.meta.description', 'longText'],
  ['blog.eyebrow', 'text'],
  ['blog.title', 'text'],
  ['blog.intro', 'longText'],

  // contact
  ['contact.meta.title', 'text'],
  ['contact.meta.description', 'longText'],
  ['contact.eyebrow', 'text'],
  ['contact.title', 'text'],
  ['contact.intro', 'longText'],
  ['contact.aside.title', 'text'],
  ['contact.aside.body', 'longText'],
  ['contact.aside.emailLabel', 'text'],
  ['contact.aside.locationLabel', 'text'],
  ['contact.aside.location', 'longText'],
  ['contact.aside.languagesLabel', 'text'],
  ['contact.aside.languages', 'text'],

  // faq
  ['faq.meta.title', 'text'],
  ['faq.meta.description', 'longText'],
  ['faq.eyebrow', 'text'],
  ['faq.title', 'text'],
  ['faq.intro', 'longText'],
  ['faq.groups.0.title', 'text'],
  ['faq.groups.0.items.0.question', 'text'],
  ['faq.groups.0.items.0.answer', 'longText'],
  ['faq.groups.0.items.1.question', 'text'],
  ['faq.groups.0.items.1.answer', 'longText'],
  ['faq.groups.0.items.2.question', 'text'],
  ['faq.groups.0.items.2.answer', 'longText'],
  ['faq.groups.0.items.3.question', 'text'],
  ['faq.groups.0.items.3.answer', 'longText'],
  ['faq.groups.1.title', 'text'],
  ['faq.groups.1.items.0.question', 'text'],
  ['faq.groups.1.items.0.answer', 'longText'],
  ['faq.groups.1.items.1.question', 'text'],
  ['faq.groups.1.items.1.answer', 'longText'],
  ['faq.groups.2.title', 'text'],
  ['faq.groups.2.items.0.question', 'text'],
  ['faq.groups.2.items.0.answer', 'longText'],
  ['faq.groups.2.items.1.question', 'text'],
  ['faq.groups.2.items.1.answer', 'longText'],

  // stack
  ['stack.meta.title', 'text'],
  ['stack.meta.description', 'longText'],
  ['stack.eyebrow', 'text'],
  ['stack.title', 'text'],
  ['stack.intro', 'longText'],
  ['stack.platform.title', 'text'],
  ['stack.platform.body', 'longText'],
  ['stack.platform.layers.0.label', 'text'],
  ['stack.platform.layers.0.value', 'text'],
  ['stack.platform.layers.1.label', 'text'],
  ['stack.platform.layers.1.value', 'text'],
  ['stack.platform.layers.2.label', 'text'],
  ['stack.platform.layers.2.value', 'text'],
  ['stack.platform.layers.3.label', 'text'],
  ['stack.platform.layers.3.value', 'text'],
  ['stack.built.title', 'text'],
  ['stack.built.body', 'longText'],
  ['stack.built.link', 'text'],
  ['stack.links.title', 'text'],
  ['stack.links.email', 'text'],

  // legal
  ['legal.impressum.meta.title', 'text'],
  ['legal.impressum.meta.description', 'text'],
  ['legal.impressum.eyebrow', 'text'],
  ['legal.impressum.title', 'text'],
  ['legal.impressum.intro', 'text'],
  ['legal.impressum.sections.0.title', 'text'],
  ['legal.impressum.sections.0.lines[]', 'list'],
  ['legal.impressum.sections.1.title', 'text'],
  ['legal.impressum.sections.1.lines[]', 'list'],
  ['legal.impressum.sections.2.title', 'text'],
  ['legal.impressum.sections.2.lines[]', 'list'],
  ['legal.impressum.sections.3.title', 'text'],
  ['legal.impressum.sections.3.body', 'longText'],
  ['legal.impressum.sections.4.title', 'text'],
  ['legal.impressum.sections.4.body', 'longText'],
  ['legal.impressum.sections.5.title', 'text'],
  ['legal.impressum.sections.5.body', 'longText'],
  ['legal.impressum.sections.6.title', 'text'],
  ['legal.impressum.sections.6.body', 'longText'],
  ['legal.impressum.updated', 'text'],
  ['legal.privacy.meta.title', 'text'],
  ['legal.privacy.meta.description', 'longText'],
  ['legal.privacy.eyebrow', 'text'],
  ['legal.privacy.title', 'text'],
  ['legal.privacy.intro', 'longText'],
  ['legal.privacy.sections.0.title', 'text'],
  ['legal.privacy.sections.0.lines[]', 'list'],
  ['legal.privacy.sections.1.title', 'text'],
  ['legal.privacy.sections.1.body', 'longText'],
  ['legal.privacy.sections.2.title', 'text'],
  ['legal.privacy.sections.2.body', 'longText'],
  ['legal.privacy.sections.3.title', 'text'],
  ['legal.privacy.sections.3.body', 'longText'],
  ['legal.privacy.sections.4.title', 'text'],
  ['legal.privacy.sections.4.body', 'longText'],
  ['legal.privacy.sections.5.title', 'text'],
  ['legal.privacy.sections.5.body', 'longText'],
  ['legal.privacy.sections.6.title', 'text'],
  ['legal.privacy.sections.6.lines[]', 'list'],
  ['legal.privacy.sections.7.title', 'text'],
  ['legal.privacy.sections.7.body', 'longText'],
  ['legal.privacy.sections.8.title', 'text'],
  ['legal.privacy.sections.8.body', 'longText'],
  ['legal.privacy.updated', 'text'],

  // industries (the /webdesign-erfurt landing pages)
  ['industries.hub.meta.title', 'text'],
  ['industries.hub.meta.description', 'longText'],
  ['industries.hub.eyebrow', 'text'],
  ['industries.hub.title', 'text'],
  ['industries.hub.intro', 'longText'],
  ['industries.hub.cardsTitle', 'text'],
  ['industries.hub.cardLink', 'text'],
  ['industries.faqTitle', 'text'],
  ['industries.servicesLink', 'text'],
  ['industries.cta.title', 'text'],
  ['industries.cta.body', 'longText'],
  ['industries.cta.button', 'text'],
  ['industries.pages.cafes.meta.title', 'text'],
  ['industries.pages.cafes.meta.description', 'longText'],
  ['industries.pages.cafes.card.title', 'text'],
  ['industries.pages.cafes.card.body', 'longText'],
  ['industries.pages.cafes.title', 'text'],
  ['industries.pages.cafes.intro', 'longText'],
  ['industries.pages.cafes.needs.title', 'text'],
  ['industries.pages.cafes.needs.items[]', 'list'],
  ['industries.pages.cafes.packages.title', 'text'],
  ['industries.pages.cafes.packages.body', 'longText'],
  ['industries.pages.cafes.local.title', 'text'],
  ['industries.pages.cafes.local.body', 'longText'],
  ['industries.pages.cafes.faq.0.question', 'text'],
  ['industries.pages.cafes.faq.0.answer', 'longText'],
  ['industries.pages.cafes.faq.1.question', 'text'],
  ['industries.pages.cafes.faq.1.answer', 'longText'],
  ['industries.pages.cafes.faq.2.question', 'text'],
  ['industries.pages.cafes.faq.2.answer', 'longText'],
  ['industries.pages.hairdressers.meta.title', 'text'],
  ['industries.pages.hairdressers.meta.description', 'longText'],
  ['industries.pages.hairdressers.card.title', 'text'],
  ['industries.pages.hairdressers.card.body', 'longText'],
  ['industries.pages.hairdressers.title', 'text'],
  ['industries.pages.hairdressers.intro', 'longText'],
  ['industries.pages.hairdressers.needs.title', 'text'],
  ['industries.pages.hairdressers.needs.items[]', 'list'],
  ['industries.pages.hairdressers.packages.title', 'text'],
  ['industries.pages.hairdressers.packages.body', 'longText'],
  ['industries.pages.hairdressers.faq.0.question', 'text'],
  ['industries.pages.hairdressers.faq.0.answer', 'longText'],
  ['industries.pages.hairdressers.faq.1.question', 'text'],
  ['industries.pages.hairdressers.faq.1.answer', 'longText'],
  ['industries.pages.hairdressers.faq.2.question', 'text'],
  ['industries.pages.hairdressers.faq.2.answer', 'longText'],
  ['industries.pages.practices.meta.title', 'text'],
  ['industries.pages.practices.meta.description', 'longText'],
  ['industries.pages.practices.card.title', 'text'],
  ['industries.pages.practices.card.body', 'longText'],
  ['industries.pages.practices.title', 'text'],
  ['industries.pages.practices.intro', 'longText'],
  ['industries.pages.practices.needs.title', 'text'],
  ['industries.pages.practices.needs.items[]', 'list'],
  ['industries.pages.practices.packages.title', 'text'],
  ['industries.pages.practices.packages.body', 'longText'],
  ['industries.pages.practices.faq.0.question', 'text'],
  ['industries.pages.practices.faq.0.answer', 'longText'],
  ['industries.pages.practices.faq.1.question', 'text'],
  ['industries.pages.practices.faq.1.answer', 'longText'],
  ['industries.pages.trades.meta.title', 'text'],
  ['industries.pages.trades.meta.description', 'longText'],
  ['industries.pages.trades.card.title', 'text'],
  ['industries.pages.trades.card.body', 'longText'],
  ['industries.pages.trades.title', 'text'],
  ['industries.pages.trades.intro', 'longText'],
  ['industries.pages.trades.needs.title', 'text'],
  ['industries.pages.trades.needs.items[]', 'list'],
  ['industries.pages.trades.packages.title', 'text'],
  ['industries.pages.trades.packages.body', 'longText'],
  ['industries.pages.trades.faq.0.question', 'text'],
  ['industries.pages.trades.faq.0.answer', 'longText'],
  ['industries.pages.trades.faq.1.question', 'text'],
  ['industries.pages.trades.faq.1.answer', 'longText'],

  // notFound
  ['notFound.title', 'text'],
  ['notFound.body', 'text'],
  ['notFound.link', 'text'],
]

/**
 * Lists whose length the layout fixes. The homepage demo positions its three
 * notes and three navigation tabs one by one (`note-0`…`note-2`, the second
 * tab drawn as active), so those lists can be reordered and reworded but not
 * grown or shrunk. Every other list renders however many lines it holds.
 */
const FIXED_LENGTH: Record<string, number> = {
  'home.story.demo.notes[]': 3,
  'home.story.demo.navigation[]': 3,
}

/**
 * Copy fields that may be saved empty. `services.pricing.taxNote` ships empty:
 * the page shows it only once the owner has written one, and clearing it again
 * is how it is taken down.
 */
const OPTIONAL_COPY: ReadonlySet<string> = new Set(['services.pricing.taxNote'])

/** Facts about the owner, held once for all three languages. */
const FACTS: ReadonlyArray<{ key: string; kind: ContentKind; format: ContentFormat; optional: boolean }> = [
  { key: 'site.email', kind: 'text', format: 'email', optional: false },
  // Empty until the owner fills it in; the site leaves it out while empty.
  { key: 'site.phone', kind: 'text', format: 'phone', optional: true },
  { key: 'site.city', kind: 'text', format: 'plain', optional: false },
  // The profile links in the footer, the Stack page and Google's `sameAs`.
  // Replaced `site.github` and `site.linkedin` (27 Sep 2026); rows stored under
  // those two keys are no longer read.
  { key: 'site.links', kind: 'links', format: 'url', optional: true },
]

/**
 * The editor's page order: the pages a visitor can open, then `site` (not a
 * page), then the pages the landing replaced on 12 Dec 2026, which are no
 * longer shown.
 */
export const CONTENT_PAGES = [
  'landing',
  'work',
  'blog',
  'legal',
  'shell',
  'notFound',
  'site',
  'home',
  'services',
  'industries',
  'about',
  'faq',
  'contact',
  'stack',
] as const

/** Search engines cut titles and descriptions at about these lengths. */
const SEO_GUIDANCE: Record<string, number> = { title: 60, description: 155 }

const readDefault = (language: ContentLanguage, key: string): ContentValue | undefined => {
  const value = readContentPath(content[language], key)

  return typeof value === 'number' ? undefined : value
}

/**
 * The length the design was built for: the longest translation plus a
 * quarter.
 */
const guidanceFor = (key: string, kind: ContentKind): number => {
  const leaf = key.split('.').at(-1) ?? ''
  if (key.includes('.meta.') && leaf in SEO_GUIDANCE) return SEO_GUIDANCE[leaf]

  const longest = Math.max(
    ...(['de', 'en', 'ar'] as const).map((language) => {
      const value = readDefault(language, key)
      if (typeof value === 'string') return value.length
      if (Array.isArray(value)) return Math.max(0, ...value.map((entry) => (typeof entry === 'string' ? entry.length : 0)))
      return 0
    }),
  )

  return Math.max(kind === 'list' ? 16 : 40, Math.ceil((longest * 1.25) / 10) * 10)
}

/** `legal.impressum.sections.0.title` → page `legal`, section `impressum`. */
const sectionFor = (key: string): string => {
  const parts = key.replace(/\[\]$/u, '').split('.')

  // `industries.pages.cafes.title` → section `cafes`: one section per industry page.
  if (parts[0] === 'industries' && parts[1] === 'pages' && parts.length >= 4) return parts[2]

  return parts.length >= 3 ? parts[1] : 'header'
}

const buildRegistry = (): ContentFieldDefinition[] => {
  const copy = COPY.map(([key, kind]): ContentFieldDefinition => {
    for (const language of ['de', 'en', 'ar'] as const) {
      const value = readDefault(language, key)
      const shapeMatches = kind === 'list' ? Array.isArray(value) : typeof value === 'string'

      // A registry line that no longer matches the content tree is a release
      // bug, and failing at start-up is the only way it cannot reach the owner.
      if (!shapeMatches) {
        throw new Error(`Content registry: ${key} (${language}) is not a ${kind} in the content tree`)
      }
    }

    const fixed = FIXED_LENGTH[key]

    return {
      key,
      page: key.split('.')[0],
      section: sectionFor(key),
      kind,
      scope: key.startsWith('legal.') ? 'legal' : key.includes('.meta.') ? 'seo' : 'copy',
      format: 'plain',
      shared: false,
      optional: OPTIONAL_COPY.has(key),
      guidance: guidanceFor(key, kind),
      minEntries: kind === 'list' ? (fixed ?? 1) : 0,
      maxEntries: kind === 'list' ? (fixed ?? CONTENT_LIMITS.listEntries) : 0,
    }
  })

  const facts = FACTS.map(
    ({ key, kind, format, optional }): ContentFieldDefinition => ({
      key,
      page: 'site',
      section: 'facts',
      kind,
      scope: 'fact',
      format,
      shared: true,
      optional,
      guidance: 0,
      minEntries: 0,
      maxEntries: kind === 'links' ? CONTENT_LIMITS.links : 0,
    }),
  )

  return [...copy, ...facts]
}

export const contentRegistry: readonly ContentFieldDefinition[] = buildRegistry()

const byKey: ReadonlyMap<string, ContentFieldDefinition> = new Map(
  contentRegistry.map((field) => [field.key, field]),
)

export const findContentField = (key: string): ContentFieldDefinition | undefined => byKey.get(key)

/** The slots a field is written in: the three languages, or `shared` alone. */
export const slotsOf = (field: ContentFieldDefinition): ContentSlot[] =>
  field.shared ? ['shared'] : ['de', 'en', 'ar']

/** The release default for one field in one slot. */
export const originalValue = (field: ContentFieldDefinition, slot: ContentSlot): ContentValue => {
  if (field.shared) {
    const fact = (site as Record<string, unknown>)[field.key.slice('site.'.length)]

    if (field.kind === 'links') return Array.isArray(fact) ? structuredClone(fact as ContentLink[]) : []

    return typeof fact === 'string' ? fact : ''
  }

  if (slot === 'shared') throw new Error(`${field.key} is written per language`)

  const value = readDefault(slot, field.key)
  if (value === undefined) throw new Error(`${field.key} has no default in ${slot}`)

  return value
}
