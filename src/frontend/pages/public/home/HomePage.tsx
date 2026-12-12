import { BookingBand } from '#/frontend/features/booking/BookingBand'
import { getContent } from '#/frontend/content'
import type { ProjectEntry } from '#/frontend/features/work/project-list'
import type { PublicPostSummary } from '#/shared/types/post.types'
import { useLanguage } from '#/frontend/i18n/language-provider'
import { BlogSection } from './BlogSection'
import { BuildSection } from './BuildSection'
import { ContactSection } from './ContactSection'
import { HeroSection } from './HeroSection'
import { HonestBand } from './HonestBand'
import { LandingFaqSection } from './LandingFaqSection'
import { PriceSection } from './PriceSection'
import { ProcessSection } from './ProcessSection'
import { WorkSection } from './WorkSection'

/**
 * The one-page landing (`docs/v2/landing.md`, approved 12 Dec 2026): the whole
 * site on one page, in this order — who he is, the honest line, what he
 * builds, real work, the one price, how it runs, a call, the questions, the
 * writing, and the form. Blog and Work keep their own pages behind it.
 *
 * Everything reads `landing`, not `home`: the Dashboard holds published
 * overrides on the old `home.*` keys that describe the retired packages.
 */
export function HomePage({ entries, posts }: { entries: ProjectEntry[]; posts: PublicPostSummary[] }) {
  const { language } = useLanguage()
  const { landing, work, blog } = getContent(language)

  return (
    <>
      <HeroSection copy={landing.hero} build={landing.build.items} />
      <HonestBand copy={landing.honest} />
      <BuildSection copy={landing.build} />
      {entries.length > 0 ? (
        <WorkSection copy={landing.work} work={work} language={language} entries={entries} />
      ) : null}
      <PriceSection copy={landing.price} />
      <ProcessSection copy={landing.process} />
      <BookingBand id="termin" />
      <LandingFaqSection copy={landing.faq} />
      <BlogSection blog={blog} copy={landing.blog} language={language} posts={posts} />
      <ContactSection copy={landing.contact} />
    </>
  )
}
