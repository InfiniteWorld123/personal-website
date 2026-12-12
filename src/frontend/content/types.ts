/**
 * Shape of the public site's copy. One object per language in `de.ts`,
 * `en.ts`, `ar.ts`. Structure and section order live in code; the owner can
 * rewrite the keys the Content release registry names
 * (`src/backend2/modules/content/content.registry.ts`) from the Dashboard.
 */

export type ServiceSlug = 'websites' | 'shopify' | 'software'

export type Link = { label: string; to: string }

export type ShellCopy = {
  nav: Array<{ label: string; to: string }>
  cta: string
  menu: { open: string; close: string; navigation: string }
  language: { label: string; names: Record<'de' | 'en' | 'ar', string> }
  theme: { light: string; dark: string; system: string; label: string }
  footer: {
    tagline: string
    location: string
    email: string
    links: string
    builtWith: string
    /**
     * Pages the footer carries but the header does not: they answer a
     * question a visitor already has rather than selling anything, so
     * putting them in the main nav would only dilute it.
     */
    more: Array<{ label: string; to: string }>
    /** Impressum and Datenschutz, in the bottom bar as German sites put them. */
    legal: Array<{ label: string; to: string }>
  }
}

export type PageMeta = { title: string; description: string }

export type HomeCopy = {
  meta: PageMeta
  hero: {
    eyebrow: string
    greeting: string
    /** Small uppercase line above the display words. */
    prefix: string
    /** Words that type in and out before `staticLine`. */
    typed: string[]
    staticLine: string
    /** One bold sentence under the display line. */
    headline: string
    sub: string
    cta: string
    secondary: string
    /** Shown on the portrait. Only ever set while it is actually true. */
    availability: string
  }
  story: {
    eyebrow: string
    title: string
    sub: string
    steps: Array<{ label: string; title: string; body: string }>
    demo: {
      caption: string
      project: string
      notes: string[]
      navigation: string[]
      request: string
      appointment: string
      confirmed: string
      action: string
    }
  }
  services: {
    eyebrow: string
    title: string
    sub: string
    /**
     * The home page's own card descriptions. Shorter and warmer than the
     * summaries on `/services`, which keep using `ServiceCopy.short`.
     */
    cards: Record<ServiceSlug, string>
    more: string
  }
  work: {
    eyebrow: string
    title: string
    sub: string
    all: string
  }
  process: {
    eyebrow: string
    title: string
    sub: string
    steps: Array<{ title: string; body: string }>
  }
  fit: {
    eyebrow: string
    title: string
    forTitle: string
    forItems: string[]
    notForTitle: string
    notForItems: string[]
    honesty: string
  }
  about: {
    eyebrow: string
    title: string
    body: string
    link: string
  }
  cta: {
    title: string
    body: string
    button: string
    alt: string
  }
}

export type ServiceCopy = {
  name: string
  short: string
  promise: string
  audienceTitle: string
  audience: string[]
  includesTitle: string
  includes: string[]
  priceTitle: string
  price: string
  priceNote: string
}

export type ServicesCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  from: string
  items: Record<ServiceSlug, ServiceCopy>
  shared: {
    title: string
    items: Array<{ title: string; body: string }>
    /** Sends the reader on to the FAQ, where the rest of the rules are. */
    faqLink: string
    /** Link to the industry pages under `/webdesign-erfurt`. */
    industriesLink: string
  }
  /** The fixed-price services, drawn as package cards at the top. */
  packages: { eyebrow: string; title: string; sub: string; note: string; cta: string; details: string }
  /** Everything else, under the packages: "starting from" and "on request" services. */
  others: { title: string; sub: string }
  /**
   * The notes under the package cards that apply to every payment model (Buy,
   * Instalments, Rent). Edited in Dashboard → Content → Services page.
   */
  pricing: {
    /** What a rental covers; shown inside the rent tab's small print. */
    rentIncludes: string
    /** Tax or VAT wording. Empty means nothing is shown. */
    taxNote: string
  }
  cta: { title: string; body: string; button: string }
}

export type AboutCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  /** Professional thinking in chapters rather than a private biography. */
  story: { title: string; chapters: Array<{ title: string; paragraphs: string[] }> }
  method: { title: string; items: Array<{ title: string; body: string }> }
  /** What a client gets from working with one person, stated plainly. */
  expect: { title: string; intro: string; items: Array<{ title: string; body: string }> }
  platform: { title: string; body: string; link: string }
  portraitAlt: string
  cta: { title: string; body: string; button: string; alt: string }
}

export type WorkCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  status: { live: string; building: string }
  visit: string
  source: string
  detailLabel: string
  previous: string
  next: string
  loadMore: string
  empty: string
  shown: string
  back: string
  detail: {
    stack: string
  }
}

/**
 * The blog's own furniture — everything around an article that is written
 * once per language rather than once per post. The articles themselves live
 * in the database, three translations each (D23).
 */
export type BlogCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  empty: string
  /** Clears the tag filter on the archive. */
  allTags: string
  /** Carries `{minutes}`. */
  readingTime: string
  readArticle: string
  loadMore: string
  back: string
  /** Carries `{project}`; shown when an article is about a case study. */
  aboutProject: string
  seeProject: string
  /** Carries `{visible}` and `{total}`. */
  shown: string
  feed: string
  /**
   * Reads and likes.
   *
   * "Reads", never "readers": no row records who opened the article, so the
   * figure counts openings and the word has to be honest about that.
   *
   * Two forms each, because "1 Aufrufe" is not German and "1 reads" is not
   * English. `Intl.PluralRules` picks between them, so a language whose rule
   * is not one-versus-many still lands on a form somebody wrote rather than on
   * a number glued to a plural noun. All four carry `{count}`.
   */
  reads: string
  readsOne: string
  likes: string
  likesOne: string
  /** The button, before and after this browser has pressed it. */
  like: string
  liked: string
  /** The latest-articles section on the home page. */
  home: { eyebrow: string; title: string; sub: string; all: string }
}

export type ContactCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  form: {
    name: string
    email: string
    company: string
    companyOptional: string
    phone: string
    phoneOptional: string
    projectType: string
    projectTypes: Array<{ value: string; label: string }>
    budget: string
    budgets: Array<{ value: string; label: string }>
    timeline: string
    timelineHint: string
    timelines: Array<{ value: string; label: string }>
    message: string
    messageHint: string
    attachment: string
    attachmentHint: string
    attachmentChoose: string
    attachmentEmpty: string
    attachmentRemove: string
    submit: string
    sending: string
    sent: { title: string; body: string }
    error: string
    errors: { name: string; email: string; message: string; attachment: string }
  }
  aside: {
    title: string
    body: string
    emailLabel: string
    locationLabel: string
    location: string
    languagesLabel: string
    languages: string
  }
}

/**
 * The objections a buyer has at this deal size, answered in the open.
 * Grouped so the page can be scanned rather than read start to finish, and
 * emitted as `FAQPage` structured data.
 */
export type FaqCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  groups: Array<{
    title: string
    items: Array<{ question: string; answer: string }>
  }>
}

/**
 * The hiring audience, kept apart from every selling page. Architecture and
 * trade-offs here; outcomes and prices there. A buyer reading this leaves,
 * and so does a hiring manager reading service packages.
 */
export type StackCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  platform: {
    title: string
    body: string
    layers: Array<{ label: string; value: string }>
  }
  built: { title: string; body: string; link: string }
  links: { title: string; email: string }
}

/**
 * One legal document. Sections carry either a paragraph or a list of lines
 * (an address, a set of rights), never both.
 */
export type LegalCopy = {
  meta: PageMeta
  eyebrow: string
  title: string
  intro: string
  sections: Array<{ title: string; body?: string; lines?: string[] }>
  updated: string
}

/** The four industries under `/webdesign-erfurt`, in the order the hub lists them. */
export type IndustryId = 'cafes' | 'hairdressers' | 'practices' | 'trades'

/** One industry landing page (`/webdesign-erfurt/<slug>`). */
export type IndustryCopy = {
  meta: PageMeta
  /** How the hub card and the breadcrumb name this page. */
  card: { title: string; body: string }
  title: string
  intro: string
  /** What visitors in this industry look for, as a list. */
  needs: { title: string; items: string[] }
  /** Which package fits. */
  packages: { title: string; body: string }
  /** A third paragraph section; only some industries have one. */
  local?: { title: string; body: string }
  faq: Array<{ question: string; answer: string }>
}

export type IndustriesCopy = {
  hub: {
    meta: PageMeta
    eyebrow: string
    title: string
    intro: string
    cardsTitle: string
    cardLink: string
  }
  /** Shared by the hub and every industry page. */
  faqTitle: string
  servicesLink: string
  cta: { title: string; body: string; button: string }
  pages: Record<IndustryId, IndustryCopy>
}

/** The sections of the one-page landing that the menu can jump to. */
export type LandingAnchor = 'leistungen' | 'arbeiten' | 'preis' | 'ablauf' | 'termin' | 'fragen' | 'blog' | 'kontakt'

/**
 * The one-page landing (`docs/v2/landing.md`, approved 12 Dec 2026).
 *
 * Its own branch of the copy, not `home`: the Dashboard has published
 * overrides on many `home.*` keys (the old packages, "Feste Preise", "Webdesign
 * aus Erfurt"), and reusing those keys would put the retired wording back on
 * the new page. Code-only until the release registry deliberately adds it.
 */
export type LandingCopy = {
  meta: PageMeta
  nav: Array<{ label: string; hash: LandingAnchor }>
  hero: {
    /** The small chip above the greeting. */
    chip: string
    greeting: string
    /** Small uppercase line above the display words. */
    prefix: string
    /** Words that type in and out before `staticLine`. */
    typed: string[]
    staticLine: string
    /** The page's only <h1>. */
    headline: string
    sub: string
    write: string
    whatsapp: string
    book: string
    /** Shown on the portrait. Only ever set while it is actually true. */
    availability: string
  }
  honest: { title: string; body: string }
  build: {
    eyebrow: string
    title: string
    sub: string
    items: Array<{ name: string; body: string; parts: string[] }>
  }
  work: { eyebrow: string; title: string; sub: string; all: string }
  price: {
    eyebrow: string
    /** Visually hidden heading; the two price lines are the visible title. */
    title: string
    buy: string
    rent: string
    rest: string
    points: string[]
    ask: string
  }
  process: { eyebrow: string; title: string; sub: string; steps: Array<{ title: string; body: string }> }
  faq: { eyebrow: string; title: string; sub: string; items: Array<{ question: string; answer: string }> }
  blog: { eyebrow: string; title: string; sub: string; all: string }
  contact: {
    eyebrow: string
    title: string
    sub: string
    other: string
    whatsapp: string
    email: string
  }
  footer: {
    tagline: string
    profiles: string
    pages: string
    /** The accessible name of the Impressum and Datenschutz row. */
    legal: string
    blog: string
    work: string
  }
}

export type SiteContent = {
  shell: ShellCopy
  industries: IndustriesCopy
  home: HomeCopy
  landing: LandingCopy
  services: ServicesCopy
  about: AboutCopy
  work: WorkCopy
  blog: BlogCopy
  contact: ContactCopy
  faq: FaqCopy
  stack: StackCopy
  legal: { impressum: LegalCopy; privacy: LegalCopy }
  notFound: { title: string; body: string; link: string }
}
