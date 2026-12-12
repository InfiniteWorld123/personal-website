import { Mail } from 'lucide-react'
import { Container } from '#/frontend/components/layout/public/Container'
import { Eyebrow } from '#/frontend/components/layout/public/Section'
import { SocialIcon } from '#/frontend/components/SocialIcon'
import { Button } from '#/frontend/components/ui/button'
import { getContent, getSite } from '#/frontend/content'
import type { LandingCopy } from '#/frontend/content/types'
import { BookingAside } from '#/frontend/features/booking/BookingAside'
import { contactFormV2 } from '#/frontend/features/contact/contact-v2-lazy'
import { useLanguage } from '#/frontend/i18n/language-provider'
import { SplitWords, useReveal, useTilt } from '#/frontend/motion'

/**
 * The end of the page and its main door: the same Backend2 contact form the
 * old Contact page had (TanStack Form, Turnstile, one optional file), with
 * the booking card and WhatsApp beside it for whoever would rather not write.
 */
export function ContactSection({ copy }: { copy: LandingCopy['contact'] }) {
  const { language } = useLanguage()
  const { contact } = getContent(language)
  const facts = getSite()
  const whatsapp = facts.links.find((link) => link.platform === 'whatsapp')
  const ref = useReveal<HTMLElement>()
  const mailTilt = useTilt<HTMLAnchorElement>()

  return (
    <section id="kontakt" ref={ref} data-reveal-scope="" className="contact-light py-section lg:py-section-lg">
      <Container className="contact-layout landing-contact">
        {/* Three blocks, not two columns, so a phone can put the form right
            under the heading: writing is the page's first door. */}
        <div className="landing-contact-intro flex flex-col">
          <Eyebrow data-reveal>{copy.eyebrow}</Eyebrow>
          <h2 className="section-title mt-5 text-display-lg text-foreground">
            <SplitWords text={copy.title} />
          </h2>
          <p data-reveal className="hero-copy mt-5 text-base leading-8 sm:text-[1.05rem]">
            {copy.sub}
          </p>
        </div>

        <div className="landing-contact-other flex flex-col gap-8">
          <div data-reveal className="flex flex-col gap-3">
            <p className="m-0 text-base font-semibold text-foreground">{copy.other}</p>
            {whatsapp ? (
              <Button asChild size="lg" variant="outline" className="w-fit rounded-full px-6">
                <a href={whatsapp.url} target="_blank" rel="noreferrer">
                  <SocialIcon platform="whatsapp" className="size-4" />
                  {copy.whatsapp}
                </a>
              </Button>
            ) : null}
          </div>

          <BookingAside />

          <a
            data-reveal
            href={`mailto:${facts.email}`}
            data-tilt
            ref={mailTilt}
            className="contact-info-card flex items-center gap-4 rounded-[1.4rem] px-5 py-4"
          >
            <span className="brand-mark text-primary">
              <Mail className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-foreground/45 rtl:tracking-normal">
                {copy.email}
              </span>
              <span className="truncate text-sm font-semibold text-foreground" dir="ltr">
                {facts.email}
              </span>
            </span>
          </a>
        </div>

        <div className="landing-contact-form contact-form-card rounded-[1.75rem] p-6 sm:p-9">
          <contactFormV2.Page copy={contact.form} language={language} />
        </div>
      </Container>
    </section>
  )
}
