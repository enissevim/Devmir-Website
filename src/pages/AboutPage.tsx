import { PageMeta } from '@/components/seo/PageMeta'
import { Button } from '@/components/ui/Button'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { GivingBack } from '@/components/ui/GivingBack'
import { PageIntro } from '@/components/ui/PageIntro'
import { PhotoTrio } from '@/components/ui/PhotoTrio'
import { PlainList } from '@/components/ui/PlainList'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SplitList } from '@/components/ui/SplitList'
import { aboutContent, aboutMeta } from '@/content/about'

export function AboutPage() {
  const { hero, video, story, tradeShows, makingSelling, values, workWithUs } = aboutContent

  return (
    <>
      <PageMeta {...aboutMeta} />

      <PageIntro
        id="about-hero-heading"
        headline={hero.headline}
        media={<PhotoTrio {...hero.photos} />}
      >
        {hero.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </PageIntro>

      <Section variant="white" ariaLabelledby="about-video-heading">
        <Container>
          <div className="mx-auto max-w-[680px] text-center">
            <SectionHeader id="about-video-heading" title={video.headline} align="center" />
            <p className="mt-5 type-body text-muted">{video.paragraph}</p>
          </div>

          <div className="mt-10 lg:mt-12">
            <video
              src={video.src}
              poster={video.poster}
              width={1280}
              height={720}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={video.label}
              className="aspect-video h-auto w-full rounded-2xl bg-navy object-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            />
          </div>
        </Container>
      </Section>

      <Section variant="surface" ariaLabelledby="story-heading">
        <Container>
          <div className="max-w-[44rem]">
            <SectionHeader id="story-heading" title={story.headline} />
            <p className="mt-5 type-body text-muted">{story.paragraph}</p>
          </div>
          <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
            {story.steps.map((step, index) => (
              <li key={step} className="border-t-2 border-accent pt-4">
                <p className="font-display text-lg font-semibold leading-snug text-navy">{step}</p>
                {index === 0 && <p className="mt-1 text-base text-muted">2002</p>}
              </li>
            ))}
          </ol>
          <blockquote className="mt-14 max-w-[46rem] font-display text-2xl font-semibold leading-snug text-navy text-balance">
            {story.quote}
          </blockquote>
        </Container>
      </Section>

      <Section variant="white" ariaLabelledby="trade-shows-heading">
        <Container>
          <div className="grid items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:max-lg:col-span-2 lg:pr-8">
              <SectionHeader id="trade-shows-heading" title={tradeShows.headline} />
              <p className="mt-5 max-w-[34rem] type-body text-muted">{tradeShows.text}</p>
            </div>
            {tradeShows.photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="aspect-[3/2] w-full rounded-xl object-cover"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="white" className="pt-0 lg:pt-0" ariaLabelledby="making-selling-heading">
        <Container>
          <SplitList
            id="making-selling-heading"
            title={makingSelling.headline}
            text={makingSelling.text}
          >
            <PlainList items={makingSelling.items} columns={2} />
          </SplitList>
        </Container>
      </Section>

      <Section variant="white" className="pt-0 lg:pt-0" ariaLabelledby="values-heading">
        <Container>
          <div>
            <div className="grid items-center gap-10 md:grid-cols-[320px_1fr] lg:gap-20">
              <img
                src={values.image}
                alt={values.imageAlt}
                width={480}
                height={640}
                className="aspect-[3/4] w-full max-w-[320px] rounded-2xl object-cover"
                loading="lazy"
                decoding="async"
              />
              <div>
                <SectionHeader id="values-heading" title={values.headline} />
                <ul className="mt-8 space-y-7">
                  {values.items.map((item) => (
                    <li key={item.title}>
                      <h3 className="font-display text-xl font-semibold text-navy">{item.title}</h3>
                      <p className="mt-2 max-w-[34rem] type-body text-muted">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <GivingBack />

      <Section variant="white" ariaLabelledby="work-with-us-heading">
        <Container>
          <SectionHeader id="work-with-us-heading" title={workWithUs.headline} />
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {workWithUs.cards.map((card) => (
              <div key={card.title} className="border-t border-border pt-6">
                <h3 className="font-display text-2xl font-semibold text-navy">{card.title}</h3>
                <p className="mt-3 max-w-[34rem] type-body text-muted">{card.text}</p>
                <div className="mt-6">
                  <Button as="a" href={card.cta.href} variant="secondary">
                    {card.cta.label}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <ContactBand />
    </>
  )
}
