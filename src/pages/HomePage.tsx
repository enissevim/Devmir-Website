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
        media={
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[1fr_1.7fr_1fr] md:gap-4">
            <img
              src={hero.photos.warehouse.src}
              alt={hero.photos.warehouse.alt}
              width={1280}
              height={720}
              fetchPriority="high"
              className="col-span-2 h-56 w-full rounded-xl object-cover md:order-2 md:col-span-1 md:h-[21rem]"
            />
            <img
              src={hero.photos.showroom.src}
              alt={hero.photos.showroom.alt}
              width={1280}
              height={720}
              className="h-44 w-full rounded-xl object-cover object-right md:order-1 md:h-[21rem]"
            />
            <img
              src={hero.photos.building.src}
              alt={hero.photos.building.alt}
              width={1280}
              height={720}
              className="h-44 w-full rounded-xl object-cover object-[72%_50%] md:order-3 md:h-[21rem]"
            />
          </div>
        }
      >
        <p>{hero.paragraph}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
          <Button as="a" href={hero.primaryCta.href} variant="light">
            {hero.primaryCta.label}
          </Button>
          <Link
            to={hero.secondaryCta.href}
            className="py-2.5 text-base font-medium text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {hero.secondaryCta.label}
          </Link>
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
                  <h3 className="mt-7">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      width={640}
                      height={brand.logoHeight}
                      className="h-auto w-60"
                      loading="lazy"
                      decoding="async"
                    />
                  </h3>
                  <p className="mt-5 max-w-[30rem] type-body text-muted">{brand.text}</p>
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
              <div className="aspect-video overflow-hidden rounded-2xl bg-surface">
                <AutoplayVideo src={ourStory.video.src} poster={ourStory.video.poster} />
              </div>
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
