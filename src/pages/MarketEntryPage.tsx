import { PageMeta } from '@/components/seo/PageMeta'
import { Cta, Details, Heading, PageHero, Section, Split, Steps } from '@/components/ui/Blocks'
import { marketEntryContent, marketEntryMeta } from '@/content/market-entry'

export function MarketEntryPage() {
  const { hero, howWeHelp, whoItsFor, whyDevmir, cta } = marketEntryContent

  return (
    <>
      <PageMeta {...marketEntryMeta} />
      <PageHero eyebrow={hero.eyebrow} title={hero.headline} text={hero.paragraph} />

      <Section>
        <Heading eyebrow="How we help" title={howWeHelp.headline} text={howWeHelp.intro} />
        <Steps items={howWeHelp.steps} four />
      </Section>

      <Section cream id="manufacturers">
        <Heading eyebrow="Who it's for" title={whoItsFor.headline} text={whoItsFor.intro} />
        <Details items={whoItsFor.items} three />
      </Section>

      <Section>
        <Split
          eyebrow="Why Devmir"
          title={whyDevmir.headline}
          paragraphs={[whyDevmir.lead]}
          photo={hero.photo}
          photoFirst
        />
        <div className="mt-14">
          <Details items={whyDevmir.items} three />
        </div>
      </Section>

      <Cta title={cta.headline} text={cta.line} href="/contact/?topic=market-entry" />
    </>
  )
}
