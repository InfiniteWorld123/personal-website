import {
  type ContentFieldDefinition,
  type ContentLanguage,
  type ContentSlot,
  type ContentLink,
  type ContentValue,
  contentAsText,
  isTextList,
  linkName,
} from '#/backend2/contracts/content.contract'

/**
 * How the Content editor names things, in the owner's words rather than the
 * registry's keys. `home.story.steps.0.title` is "How it works › Step 1 ›
 * Title"; the key itself is still shown, small, for anyone who needs it.
 */

export const PAGE_NAME: Record<string, string> = {
  landing: 'Home page',
  work: 'Work page',
  blog: 'Blog page',
  legal: 'Legal',
  shell: 'Footer',
  notFound: 'Page not found',
  site: 'Site facts',
  // Replaced by the one-page home on 12 Dec 2026: kept, but no visitor sees them.
  home: 'Old home page (not shown)',
  services: 'Old services page (not shown)',
  industries: 'Old Webdesign Erfurt pages (not shown)',
  about: 'Old About page (not shown)',
  faq: 'Old FAQ page (not shown)',
  contact: 'Old Contact page (not shown)',
  stack: 'Old Stack page (not shown)',
}

/** The public address each page is previewed at. */
export const PAGE_PATH: Record<string, string> = {
  landing: '',
  home: '',
  services: '/services',
  work: '/work',
  about: '/about',
  blog: '/blog',
  faq: '/faq',
  industries: '/webdesign-erfurt',
  contact: '/contact',
  stack: '/stack',
  legal: '/impressum',
  shell: '',
  notFound: '/…',
  site: '/contact',
}

export const LANGUAGE_NAME: Record<ContentSlot, string> = {
  de: 'German',
  en: 'English',
  ar: 'Arabic',
  shared: 'all languages',
}

const WORDS: Record<string, string> = {
  meta: 'Search result', header: 'Page top', hero: 'Hero', story: 'How it works', services: 'Services',
  work: 'Work', process: 'Process', fit: 'Who it fits', about: 'About', cta: 'Call to action',
  shared: 'Shared rules', method: 'Method', expect: 'What to expect', platform: 'Platform',
  aside: 'Beside the form', groups: 'Questions', built: 'Built with', links: 'Links',
  impressum: 'Impressum', privacy: 'Privacy policy', footer: 'Footer', facts: 'Your details',
  home: 'Homepage section', title: 'Title', description: 'Description', eyebrow: 'Small line above',
  sub: 'Text under the title', intro: 'Introduction', body: 'Text', typed: 'Rotating words',
  staticLine: 'Word after them', headline: 'Headline', greeting: 'Greeting', prefix: 'Line above',
  secondary: 'Second button', availability: 'Portrait badge', button: 'Button', alt: 'Second link',
  link: 'Link text', label: 'Label', steps: 'Step', items: 'Item', chapters: 'Chapter',
  paragraphs: 'Paragraphs', sections: 'Section', lines: 'Lines', question: 'Question', answer: 'Answer',
  demo: 'Demo', notes: 'Notes', navigation: 'Tabs', caption: 'Caption', project: 'Project',
  request: 'Request', appointment: 'Appointment', confirmed: 'Confirmed', action: 'Action',
  forTitle: 'Fits — title', forItems: 'Fits — points', notForTitle: 'Does not fit — title',
  notForItems: 'Does not fit — points', honesty: 'Honest note', portraitAlt: 'Portrait description',
  layers: 'Layer', value: 'Value', updated: 'Last updated', tagline: 'Tagline', location: 'Location',
  email: 'Email', builtWith: 'Built-with line', faqLink: 'FAQ link', emailLabel: 'Email label',
  locationLabel: 'Location label', languagesLabel: 'Languages label', languages: 'Languages',
  packages: 'Website packages', others: 'Other services', note: 'Small note', details: 'Details link',
  pricing: 'Payment models (Buy, Instalments, Rent)', rentIncludes: 'What rent includes',
  taxNote: 'Tax note (shown only when filled in)',
  all: 'All-link', phone: 'Phone number', city: 'City',
  hub: 'Hub page', cafes: 'Cafés & restaurants', hairdressers: 'Hairdressers & barbershops',
  practices: 'Practices & therapists', trades: 'Trades', card: 'Card on the hub', needs: 'What customers look for',
  local: 'Why local', cardsTitle: 'Cards heading', cardLink: 'Card link', faqTitle: 'Questions heading',
  servicesLink: 'Services link', industriesLink: 'Webdesign Erfurt link',
  // The one-page home (`landing.*`).
  chip: 'Small chip on top', write: 'First button (write to me)', whatsapp: 'WhatsApp button',
  book: 'Booking button', honest: 'Blue band', build: 'What I build', name: 'Name', parts: 'Small tags',
  price: 'Price', buy: 'Price to buy', rent: 'Price to rent', rest: 'Text under the price', points: 'Points',
  ask: 'Button', faq: 'Questions', blog: 'Blog', contact: 'Contact', other: 'Title above the other ways',
}

/** Words that mean something else on the industry pages than elsewhere. */
const INDUSTRY_WORDS: Record<string, string> = { packages: 'Which package fits', faq: 'Question' }

const word = (part: string) =>
  WORDS[part] ?? part.replace(/([A-Z])/g, ' $1').replace(/^./, (first) => first.toUpperCase())

export const fieldLabel = (field: Pick<ContentFieldDefinition, 'key' | 'section'>): string => {
  if (field.key === 'site.links') return 'Profile links'

  const industryPage = field.key.startsWith('industries.pages.')
  // `industries.pages.cafes.title`: the industry is the section heading already.
  const parts = field.key.replace(/\[\]$/u, '').split('.').slice(industryPage ? 3 : 1)
  const out: string[] = []

  parts.forEach((part, index) => {
    if (industryPage && part in INDUSTRY_WORDS) {
      out.push(INDUSTRY_WORDS[part])
      return
    }
    if (/^\d+$/u.test(part) && out.length > 0) {
      out[out.length - 1] = `${out[out.length - 1]} ${Number(part) + 1}`
      return
    }
    // The section is already the heading above the field.
    if (index === 0 && parts.length > 1 && part === field.section) return
    out.push(word(part))
  })

  return out.join(' › ') || word(field.section)
}

export const sectionLabel = (section: string) => (section === 'header' ? 'Page top' : word(section))

export const slotOf = (field: ContentFieldDefinition, language: ContentLanguage): ContentSlot =>
  field.shared ? 'shared' : language

/** A profile link as the editor writes it in history and search: name and address. */
const linkText = (link: ContentLink): string =>
  `${link.hidden ? '(hidden) ' : ''}${linkName(link)} ${link.url.replace(/^https:\/\/(www\.)?/u, '')}`

export const asText = (value: ContentValue): string => {
  if (value === '') return '(empty)'
  if (Array.isArray(value) && value.length === 0) return '(none)'
  if (typeof value !== 'string' && !isTextList(value)) return value.map(linkText).join(' · ')

  return contentAsText(value)
}

export const directionOf = (slot: ContentSlot) => (slot === 'ar' ? 'rtl' : 'ltr')

/** "Just now", "12 min ago", "Today 09:15", "21 Sep, 10:12" — Berlin time. */
export const whenText = (iso: string, now = Date.now()): string => {
  const at = new Date(iso).getTime()
  const minutes = Math.round((now - at) / 60_000)

  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`

  const zone = { timeZone: 'Europe/Berlin' } as const
  const time = new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', ...zone })
  const day = (value: number) => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...zone })

  return day(at) === day(now) ? `Today ${time}` : `${day(at)}, ${time}`
}
