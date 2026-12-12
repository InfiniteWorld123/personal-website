import { Link } from '@tanstack/react-router'
import { linkName } from '#/backend2/contracts/content.contract'
import type { ShellCopy } from '#/frontend/content/types'
import { getContent, getSite } from '#/frontend/content'
import { SocialIcon } from '#/frontend/components/SocialIcon'
import { Button } from '#/frontend/components/ui/button'
import { useLanguage } from '#/frontend/i18n/language-provider'
import { BrandMark } from './BrandMark'
import { Container } from './Container'

/**
 * The one-page landing's footer (`docs/v2/landing.md`): who, the owner's
 * profiles as the same round icon buttons the hero uses, and the few pages
 * that still exist on their own. No phone number: the owner does not take
 * calls through the site.
 */
export function SiteFooter({ copy }: { copy: ShellCopy }) {
  const { language } = useLanguage()
  const { landing } = getContent(language)
  const facts = getSite()
  const year = new Date().getFullYear()

  const pages = [
    { to: '/$lang/blog', label: landing.footer.blog },
    { to: '/$lang/work', label: landing.footer.work },
  ] as const

  return (
    <footer className="border-border border-t">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Link
            to="/$lang"
            params={{ lang: language }}
            className="inline-flex w-fit items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-widest text-foreground"
          >
            <BrandMark size={26} />
            {facts.name}
          </Link>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">{landing.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-muted-foreground text-xs font-medium tracking-[0.12em] uppercase rtl:tracking-normal">
            {landing.footer.profiles}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {facts.links.map((link) => (
              <Button
                key={link.url}
                asChild
                variant="ghost"
                size="icon"
                className="btn-glow-icon rounded-full border border-border/60 bg-card text-foreground/70 hover:text-primary"
              >
                <a href={link.url} rel="me noreferrer" target="_blank" aria-label={linkName(link)}>
                  <SocialIcon platform={link.platform} />
                </a>
              </Button>
            ))}
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="btn-glow-icon rounded-full border border-border/60 bg-card text-foreground/70 hover:text-primary"
            >
              <a href={`mailto:${facts.email}`} aria-label={facts.email}>
                <SocialIcon platform="email" />
              </a>
            </Button>
          </div>
          <a href={`mailto:${facts.email}`} dir="ltr" className="text-foreground/85 hover:text-foreground w-fit text-sm">
            {facts.email}
          </a>
        </div>

        <nav className="flex flex-col gap-2" aria-label={landing.footer.pages}>
          <p className="text-muted-foreground text-xs font-medium tracking-[0.12em] uppercase rtl:tracking-normal">
            {landing.footer.pages}
          </p>
          {pages.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              params={{ lang: language }}
              className="text-foreground/85 hover:text-foreground w-fit text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>

      <Container className="border-border text-muted-foreground flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {facts.name}
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-1" aria-label={landing.footer.legal}>
          {copy.footer.legal.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              params={{ lang: language }}
              className="hover:text-foreground w-fit"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p>{copy.footer.builtWith}</p>
      </Container>
    </footer>
  )
}
