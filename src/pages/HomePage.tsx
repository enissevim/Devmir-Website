import { Link } from 'react-router-dom'
import { PageMeta } from '@/components/seo/PageMeta'
import { AutoplayVideo } from '@/components/ui/AutoplayVideo'
import { Button } from '@/components/ui/Button'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { GivingBack } from '@/components/ui/GivingBack'
import { PageIntro } from '@/components/ui/PageIntro'
import { PlainList } from '@/components/ui/PlainList'
import { RetailerStrip } from '@/components/ui/RetailerStrip'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { homeContent, homeMeta } from '@/content/home'
import { normalizeInternalPath } from '@/lib/paths'

const textLink =
  'font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'

export function HomePage() {
  const { hero, ourBrands, whatWeDo, ourStory } = homeContent

  return (
    <>
      <PageMeta {...homeMeta} />

      <PageIntro
        id="home-hero-heading"
        headline={hero.headline}
        media={<AutoplayVideo src={hero.video.src} poster={hero.video.poster} />}
      >
        <p>{hero.paragraph}</p>
        <div className="flex flex-col gap-3 pt-3 sm:flex-row">
          <Button as="a" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </Button>
          <Button as="a" href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </PageIntro>

      <RetailerStrip />

      <Section variant="surface" id="our-brands" ariaLabelledby="our-brands-heading">
        <Container>
          <div>
            <SectionHeader id="our-brands-heading" title={ourBrands.headline} />
          </div>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-10">
            {ourBrands.brands.map((brand) => (
              <div key={brand.name}>
                <article>
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="brand-photo block overflow-hidden rounded-2xl"
                  >
                    <img
                      src={brand.image}
                      alt=""
                      width={1200}
                      height={900}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-navy">
                    {brand.name}
                  </h3>
                  <p className="mt-3 max-w-[30rem] type-body text-muted">{brand.text}</p>
                  <p className="mt-5">
                    <a
                      href={brand.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      {brand.cta}
                    </a>
                  </p>
                </article>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="white" ariaLabelledby="what-we-do-heading">
        <Container>
          <div>
            <SectionHeader id="what-we-do-heading" title={whatWeDo.headline} />
            <div className="mt-10">
              <PlainList items={whatWeDo.items} />
            </div>
            <div className="mt-12 flex flex-col gap-x-8 gap-y-3 text-base text-charcoal sm:flex-row sm:flex-wrap">
              <span>{whatWeDo.prompt}</span>
              {whatWeDo.links.map((link) => (
                <Link key={link.href} to={normalizeInternalPath(link.href)} className={textLink}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="white" className="pt-0 lg:pt-0" ariaLabelledby="our-story-heading">
        <Container>
          <div>
            <div className="grid items-center gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
              <img
                src={ourStory.image}
                alt={ourStory.imageAlt}
                width={1280}
                height={720}
                className="aspect-video w-full rounded-2xl object-cover"
                loading="lazy"
                decoding="async"
              />
              <div>
                <SectionHeader id="our-story-heading" title={ourStory.headline} />
                <div className="mt-5 space-y-4 type-body text-muted">
                  {ourStory.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-6">
                  <Link to={ourStory.cta.href} className={textLink}>
                    {ourStory.cta.label}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <GivingBack />
      <ContactBand />
    </>
  )
}
