import { PageMeta } from '@/components/seo/PageMeta'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { PageIntro } from '@/components/ui/PageIntro'
import { PlainList } from '@/components/ui/PlainList'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { WhereWeSell } from '@/components/ui/WhereWeSell'
import { whatWeDoContent, whatWeDoMeta } from '@/content/what-we-do'

export function WhatWeDoPage() {
  const { hero, steps, audiences } = whatWeDoContent

  return (
    <>
      <PageMeta {...whatWeDoMeta} />

      <PageIntro
        id="what-we-do-hero-heading"
        headline={hero.headline}
        media={
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1280}
            height={720}
            fetchPriority="high"
            className="h-64 w-full rounded-xl object-cover md:h-[26rem]"
          />
        }
      >
        <p>{hero.paragraph}</p>
      </PageIntro>

      <Section variant="white" ariaLabelledby="how-we-work-heading">
        <Container>
          <div>
            <SectionHeader id="how-we-work-heading" title={steps.headline} />
            <div className="mt-10">
              <PlainList items={steps.items} />
            </div>
          </div>
        </Container>
      </Section>

      {audiences.map((audience, index) => (
        <Section
          key={audience.id}
          id={audience.id}
          variant={index % 2 === 0 ? 'surface' : 'white'}
          ariaLabelledby={`${audience.id}-heading`}
        >
          <Container>
            <div>
              <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
                <div>
                  <SectionHeader id={`${audience.id}-heading`} title={audience.headline} />
                  <p className="mt-5 type-body text-muted">{audience.intro}</p>
                </div>
                <PlainList items={audience.items} columns={2} />
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <WhereWeSell />
      <ContactBand />
    </>
  )
}
