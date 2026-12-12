import { useRouterState } from '@tanstack/react-router'
import { createContext, useContext, type ReactNode } from 'react'
import { getContent } from '#/frontend/content'
import { useLanguage } from '#/frontend/i18n/language-provider'
import { useMagneticButtons } from '#/frontend/motion'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

const InsideShell = createContext(false)

/**
 * True inside a `PublicShell`. A 404 can render inside the language layout
 * (an unknown path below a known language) or instead of it (an unknown
 * language, or a page whose loader found nothing); it asks this to know
 * whether the header and footer are already on the page.
 */
export const useInsidePublicShell = (): boolean => useContext(InsideShell)

export function PublicShell({ children }: { children: ReactNode }) {
  const { language } = useLanguage()
  const { shell } = getContent(language)
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  useMagneticButtons()

  return (
    <InsideShell.Provider value>
      <div className="flex min-h-screen flex-col">
        <SiteHeader copy={shell} />
        {/* Keyed on the path, not the search: paging through Arbeiten should
            not replay the page entrance. */}
        <main key={pathname} className="route-fade flex-1">
          {children}
        </main>
        <SiteFooter copy={shell} />
        {/* The public AI assistant (`ChatWidget`) is not shown on the one-page
            site, by the owner's decision (`docs/v2/landing.md`, 12 Dec 2026).
            Its code and Dashboard settings stay; putting it back means
            rendering it here again, outside `main` and outside the key above,
            so a navigation never tears the conversation down (D34). */}
      </div>
    </InsideShell.Provider>
  )
}
