import { createFileRoute } from '@tanstack/react-router'
import { toLanding } from '#/frontend/lib/landing-redirect'

/** Replaced by the one-page landing (`docs/v2/landing.md`): a permanent move to the home page. */
export const Route = createFileRoute('/$lang/webdesign-erfurt/$industry')({
  beforeLoad: ({ params }) => {
    throw toLanding(params.lang)
  },
})
