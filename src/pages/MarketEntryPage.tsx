import { PageMeta } from '@/components/seo/PageMeta'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { IntroActions } from '@/components/ui/IntroActions'
import { PageIntro } from '@/components/ui/PageIntro'
import { PlainList } from '@/components/ui/PlainList'
import { RetailerStrip } from '@/components/ui/RetailerStrip'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SplitList } from '@/components/ui/SplitList'
import { StepList } from '@/components/ui/StepList'
import { marketEntryContent, marketEntryMeta } from '@/content/market-entry'

export function MarketEntryPage() {
  const { hero, howWeHelp, whoItsFor, whyDevmir, cta } = marketEntryContent

  return (
    <>
      <PageMeta {...marketEntryMeta} />

      <PageIntro
        id="market-entry-heading"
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
        <IntroActions primary={hero.primaryCta} secondary={hero.secondaryCta} />
      </PageIntro>

      <Section id="how-we-help" ariaLabelledby="how-we-help-heading">
        <Container>
          <SplitList id="how-we-help-heading" title={howWeHelp.headline} text={howWeHelp.intro}>
            <StepList steps={howWeHelp.steps} />
          </SplitList>
        </Container>
      </Section>

      <Section variant="surface" ariaLabelledby="who-its-for-heading">
        <Container>
          <div className="max-w-[44rem]">
            <SectionHeader id="who-its-for-heading" title={whoItsFor.headline} />
            <p className="mt-5 type-body text-muted">{whoItsFor.intro}</p>
          </div>
          <div className="mt-12">
            <PlainList items={whoItsFor.items} />
          </div>
        </Container>
      </Section>

      <Section className="pb-8 lg:pb-12" ariaLabelledby="why-devmir-heading">
        <Container>
          <div className="max-w-[44rem]">
            <SectionHeader id="why-devmir-heading" title={whyDevmir.headline} />
            <p className="mt-5 type-body text-muted">{whyDevmir.lead}</p>
          </div>
          <div className="mt-12">
            <PlainList items={whyDevmir.items} />
          </div>
        </Container>
      </Section>
      <RetailerStrip caption />

      <ContactBand headline={cta.headline} line={cta.line} />
    </>
  )
}
