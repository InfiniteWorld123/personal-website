// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import type { ReactNode } from 'react'

/**
 * The one-page landing's footer (`docs/v2/landing.md`, 12 Dec 2026): the
 * owner's profile links in the owner's order as round icon buttons, hidden
 * ones left out, then the e-mail; Blog and Work as the only page links; and
 * no phone number, even when one is saved.
 */

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, className, to }: { children: ReactNode; className?: string; to?: string }) => (
    <a className={className} data-to={to}>
      {children}
    </a>
  ),
}))

vi.mock('#/frontend/i18n/language-provider', () => ({ useLanguage: () => ({ language: 'de' }) }))

const { SiteFooter } = await import('#/frontend/components/layout/public/SiteFooter')
const { applyContentOverrides, emptyOverrides } = await import('#/frontend/content/overrides')
const { content } = await import('#/frontend/content/base')

afterEach(() => {
  cleanup()
  applyContentOverrides(emptyOverrides())
})

const profileColumn = () => screen.getByText('Profile').parentElement!
const iconNames = () =>
  within(profileColumn())
    .getAllByRole('link')
    .map((link) => link.getAttribute('aria-label'))
    .filter((name) => name !== null)

describe('the footer', () => {
  it('shows the release profile links and the e-mail, each as an icon button', () => {
    render(<SiteFooter copy={content.de.shell} />)

    expect(iconNames()).toEqual(['GitHub', 'LinkedIn', 'info@yamanwarda.de'])

    const github = within(profileColumn()).getByRole('link', { name: 'GitHub' })
    expect(github.getAttribute('href')).toBe('https://github.com/InfiniteWorld123')
    expect(github.getAttribute('rel')).toBe('me noreferrer')
    expect(github.querySelector('svg[aria-hidden="true"]')).not.toBeNull()
  })

  it('follows the owner’s saved list: order, names, and hidden links left out', () => {
    applyContentOverrides({
      ...emptyOverrides(),
      shared: {
        'site.links': [
          { platform: 'instagram', url: 'https://instagram.com/yaman', label: '', hidden: false },
          { platform: 'github', url: 'https://github.com/yaman', label: '', hidden: true },
          { platform: 'website', url: 'https://www.example.org', label: '', hidden: false },
        ],
      },
    })
    render(<SiteFooter copy={content.de.shell} />)

    expect(iconNames()).toEqual(['Instagram', 'example.org', 'info@yamanwarda.de'])
  })

  it('never shows a phone number, even when one is saved', () => {
    applyContentOverrides({ ...emptyOverrides(), shared: { 'site.phone': '+49 170 000' } })
    const { container } = render(<SiteFooter copy={content.de.shell} />)

    expect(container.querySelector('a[href^="tel:"]')).toBeNull()
    expect(container.textContent).not.toContain('+49 170 000')
  })

  it('links only to the pages that still exist on their own', () => {
    render(<SiteFooter copy={content.de.shell} />)

    // The mocked router link has no address, so it is found as an element, not by role.
    const pages = Array.from(screen.getByRole('navigation', { name: 'Seiten' }).querySelectorAll('a'))
    expect(pages.map((link) => link.getAttribute('data-to'))).toEqual(['/$lang/blog', '/$lang/work'])
  })
})
