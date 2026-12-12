import { createFileRoute } from '@tanstack/react-router'
import { type PlanValue, parsePlan } from '#/frontend/features/services-public/service-page'
import { toLanding } from '#/frontend/lib/landing-redirect'

/** A service address, as the old `/services` page appended it. */
const PACKAGE_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** Replaced by the one-page landing (`docs/v2/landing.md`): a permanent move to the home page. */
export const Route = createFileRoute('/$lang/contact')({
  // Kept so the links that still carry `?package=` or `?plan=` stay valid; the move drops them.
  validateSearch: (search: Record<string, unknown>): { package?: string; plan?: PlanValue } => {
    const selected = search.package

    return {
      package: typeof selected === 'string' && selected.length <= 80 && PACKAGE_PATTERN.test(selected) ? selected : undefined,
      plan: search.plan === undefined ? undefined : parsePlan(search.plan),
    }
  },
  beforeLoad: ({ params }) => {
    throw toLanding(params.lang, 'kontakt')
  },
})
