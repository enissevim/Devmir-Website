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
import { SplitList } from '@/components/ui/SplitList'
import { StepList } from '@/components/ui/StepList'
import { homeContent, homeMeta } from '@/content/home'

const textLink =
  'font-medium text-accent underline underline-offset-4 transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'

export function HomePage() {
  const { hero, bothSides, marketEntry, whoWeWorkWith, retailers, ourBrands, ourStory } = homeContent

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
        <div className="grid w-fit gap-3 pt-3 sm:max-lg:grid-cols-2">
          <Button as="a" href={hero.primaryCta.href} variant="light">
            {hero.primaryCta.label}
          </Button>
          <Button as="a" href={hero.secondaryCta.href} variant="outline-light">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </PageIntro>

      <RetailerStrip />

      <Section variant="surface" ariaLabelledby="both-sides-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
            <div>
              <SectionHeader id="both-sides-heading" title={bothSides.headline} />
              <p className="mt-5 type-body text-muted">{bothSides.intro}</p>
            </div>
            {bothSides.sides.map((side) => (
              <div key={side.title} className="border-t-2 border-accent pt-6">
                <h3 className="font-display text-3xl font-semibold text-accent">{side.title}</h3>
                <p className="mt-2 text-base text-muted">{side.text}</p>
                <ul className="mt-6 space-y-3 type-body text-navy">
                  {side.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-[46rem] font-display text-2xl font-semibold leading-snug text-navy text-balance">
            {bothSides.closing}
          </p>
        </Container>
      </Section>

      <Section variant="deep" ariaLabelledby="market-entry-heading">
        <Container>
          <SplitList
            id="market-entry-heading"
            title={marketEntry.headline}
            text={marketEntry.text}
            light
            action={
              <Button as="a" href={marketEntry.cta.href} variant="light">
                {marketEntry.cta.label}
              </Button>
            }
          >
            <StepList steps={marketEntry.steps} dark />
          </SplitList>
        </Container>
      </Section>

      <Section variant="white" ariaLabelledby="who-heading">
        <Container>
          <SplitList id="who-heading" title={whoWeWorkWith.headline} text={whoWeWorkWith.text}>
            <PlainList items={whoWeWorkWith.items} columns={2} />
          </SplitList>
        </Container>
      </Section>

      <Section variant="white" className="pt-0 lg:pt-0" ariaLabelledby="retailers-heading">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[320px_1fr] lg:gap-20">
            <img
              src={retailers.image}
              alt={retailers.imageAlt}
              width={480}
              height={640}
              className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[3/4]"
              loading="lazy"
              decoding="async"
            />
            <div className="max-w-[40rem]">
              <SectionHeader id="retailers-heading" title={retailers.headline} />
              <p className="mt-5 type-body text-muted">{retailers.text}</p>
              <ul className="mt-7 grid gap-x-10 gap-y-3 type-body text-navy sm:grid-cols-2">
                {retailers.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Button as="a" href={retailers.cta.href}>
                  {retailers.cta.label}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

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
                  <p className="mt-3 text-base text-charcoal">{brand.channels}</p>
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

      <Section variant="white" ariaLabelledby="our-story-heading">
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
                <blockquote className="mt-6 font-display text-xl font-semibold leading-snug text-navy">
                  {ourStory.quote}
                </blockquote>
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
