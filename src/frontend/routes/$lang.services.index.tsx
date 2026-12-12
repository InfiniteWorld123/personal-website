import { createFileRoute } from '@tanstack/react-router'
import { type PlanValue, parsePlan, parseServicePage } from '#/frontend/features/services-public/service-page'
import { toLanding } from '#/frontend/lib/landing-redirect'

/** Replaced by the one-page landing (`docs/v2/landing.md`): a permanent move to the home page. */
export const Route = createFileRoute('/$lang/services/')({
  // Kept so the links that still carry `?page=` or `?plan=` stay valid; the move drops them.
  validateSearch: (search: Record<string, unknown>): { page?: number; plan?: PlanValue } => {
    const page = parseServicePage(search.page)
    const plan = parsePlan(search.plan)

    return { page: page > 1 ? page : undefined, plan: plan === 'kaufen' ? undefined : plan }
  },
  beforeLoad: ({ params }) => {
    throw toLanding(params.lang, 'leistungen')
  },
})
