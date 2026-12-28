import { PageMeta } from '@/components/seo/PageMeta'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { GivingBack } from '@/components/ui/GivingBack'
import { PageIntro } from '@/components/ui/PageIntro'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { aboutContent, aboutMeta } from '@/content/about'

export function AboutPage() {
  const { hero, video, timeline, values } = aboutContent

  return (
    <>
      <PageMeta {...aboutMeta} />

      <PageIntro
        id="about-hero-heading"
        headline={hero.headline}
        media={
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        }
      >
        {hero.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </PageIntro>

      <Section variant="surface" ariaLabelledby="about-video-heading">
        <Container>
          <Reveal className="mx-auto max-w-[680px] text-center">
            <SectionHeader id="about-video-heading" title={video.headline} align="center" />
            <p className="mt-5 type-body text-muted">{video.paragraph}</p>
          </Reveal>

          <Reveal className="mt-10 lg:mt-12" delay={0.08}>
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
          </Reveal>
        </Container>
      </Section>

      <Section variant="white" ariaLabelledby="timeline-heading">
        <Container>
          <Reveal>
            <SectionHeader id="timeline-heading" title={timeline.headline} />
            <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
              {timeline.steps.map((step) => (
                <li key={step.year} className="border-t-2 border-accent pt-6">
                  <p className="font-display text-3xl font-semibold text-accent">{step.year}</p>
                  <p className="mt-3 type-body text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </Section>

      <Section variant="white" className="pt-0 lg:pt-0" ariaLabelledby="values-heading">
        <Container>
          <Reveal>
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
          </Reveal>
        </Container>
      </Section>

      <GivingBack />
      <ContactBand />
    </>
  )
}
