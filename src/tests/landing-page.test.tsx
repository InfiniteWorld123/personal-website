// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'

/**
 * The one-page landing as a visitor meets it (`docs/v2/landing.md`, approved
 * 12 Dec 2026): the sections in the agreed order, writing as the first door,
 * WhatsApp only when the owner has saved a WhatsApp link, the real contact
 * form, and never a phone button or the retired packages.
 */

// The process diagram measures its cards; jsdom has no layout to measure.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver

const state = vi.hoisted(() => ({ language: 'de' as 'de' | 'en' | 'ar' }))

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, className, to, hash }: { children: ReactNode; className?: string; to?: string; hash?: string }) => (
    <a className={className} data-to={to} data-hash={hash}>
      {children}
    </a>
  ),
}))

vi.mock('#/frontend/i18n/language-provider', () => ({
  useLanguage: () => ({ language: state.language, isRtl: state.language === 'ar' }),
}))

// No calendar in a unit test: the booking band and card stand aside, as they do while it loads.
vi.mock('#/frontend/features/booking/use-next-slots', () => ({
  useNextSlots: () => ({ type: null, timezone: 'Europe/Berlin', slots: [] }),
}))

vi.mock('#/frontend/features/contact/contact-v2-lazy', () => ({
  contactFormV2: { Page: () => <form aria-label="contact form" />, preload: () => Promise.resolve() },
}))

const { HomePage } = await import('#/frontend/pages/public/home/HomePage')
const { applyContentOverrides, emptyOverrides } = await import('#/frontend/content/overrides')
const { content } = await import('#/frontend/content/base')

afterEach(() => {
  cleanup()
  applyContentOverrides(emptyOverrides())
  state.language = 'de'
})

const renderPage = () => render(<HomePage entries={[]} posts={[]} />)

describe('the one-page landing', () => {
  it('puts the sections in the agreed order and leaves empty ones out', () => {
    const { container } = renderPage()
    const ids = Array.from(container.querySelectorAll('section[id]')).map((section) => section.id)

    // No published projects or posts here, so Work and Blog stand aside; the
    // booking band waits for the calendar.
    expect(ids).toEqual(['leistungen', 'preis', 'ablauf', 'fragen', 'kontakt'])
  })

  it.each(['de', 'en', 'ar'] as const)('says what he builds as its only <h1>, in %s', (language) => {
    state.language = language
    renderPage()

    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings.map((heading) => heading.textContent)).toEqual([content[language].landing.hero.headline])
  })

  it('makes writing the first door and offers a call when there is no WhatsApp link', () => {
    const { container } = renderPage()
    const doors = Array.from(container.querySelectorAll('.hero-section .mt-9 a'))

    expect(doors[0].getAttribute('href')).toBe('#kontakt')
    expect(doors[0].textContent).toContain('Schreib mir')
    expect(doors[1].getAttribute('data-to')).toBe('/$lang/booking')
    expect(container.querySelector('a[href*="wa.me"]')).toBeNull()
  })

  it('shows WhatsApp as the second door, and beside the form, once the owner saves a link', () => {
    applyContentOverrides({
      ...emptyOverrides(),
      shared: { 'site.links': [{ platform: 'whatsapp', url: 'https://wa.me/491700000000', label: '', hidden: false }] },
    })
    const { container } = renderPage()

    expect(container.querySelectorAll('a[href="https://wa.me/491700000000"]')).toHaveLength(2)
  })

  it('ends with the real contact form', () => {
    renderPage()

    expect(screen.getByRole('form', { name: 'contact form' }).closest('section')?.id).toBe('kontakt')
  })

  it('never shows a phone button or the retired packages', () => {
    applyContentOverrides({ ...emptyOverrides(), shared: { 'site.phone': '+49 170 000' } })
    const { container } = renderPage()

    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
    for (const retired of ['Gefunden werden', 'Vertrauen gewinnen', '999', 'Feste Preise', 'Webdesign Erfurt']) {
      expect(container.textContent, retired).not.toContain(retired)
    }
  })

  it('keeps the old home page’s saved wording off the new page', () => {
    applyContentOverrides({
      ...emptyOverrides(),
      de: { 'home.hero.sub': 'Feste Preise, persönlich aus Erfurt', 'home.hero.headline': 'Websites, mit denen Kunden dich finden' },
    })
    const { container } = renderPage()

    expect(container.textContent).not.toContain('Feste Preise')
    expect(container.textContent).toContain(content.de.landing.hero.sub)
  })

  it('shows the wording the owner saved in Dashboard → Content', () => {
    applyContentOverrides({
      ...emptyOverrides(),
      de: {
        'landing.hero.headline': 'Ich baue, was du brauchst.',
        'landing.price.points[]': ['Ein Punkt von mir.'],
        'landing.faq.items.0.question': 'Eine eigene Frage?',
      },
    })
    const { container } = renderPage()

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Ich baue, was du brauchst.')
    expect(document.getElementById('preis')!.textContent).toContain('Ein Punkt von mir.')
    expect(container.textContent).toContain('Eine eigene Frage?')
  })

  it('names the one price and leaves everything else to a conversation', () => {
    renderPage()
    const price = document.getElementById('preis')!

    expect(price.textContent).toContain('Eine Website ab 1.000 €.')
    expect(price.textContent).toContain('Oder zur Miete ab 35 € im Monat.')
    expect(price.querySelector('a')?.getAttribute('href')).toBe('#kontakt')
  })
})
