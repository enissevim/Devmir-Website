import { PageMeta } from '@/components/seo/PageMeta'
import { Channels, Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { retailersContent, retailersMeta } from '@/content/retailers-partners'

export function RetailersPartnersPage() {
  const { hero, whatWeOffer, whyDevmir, activeInMarket, cta } = retailersContent

  return (
    <>
      <PageMeta {...retailersMeta} />
      <PageHero eyebrow={hero.eyebrow} title={hero.headline} text={hero.paragraph} />

      <Section>
        <Heading eyebrow="What we offer" title={whatWeOffer.headline} text={whatWeOffer.intro} />
        <Details items={whatWeOffer.items} three />
      </Section>

      <Section cream>
        <Split
          eyebrow="Why Devmir"
          title={whyDevmir.headline}
          paragraphs={[whyDevmir.lead]}
          photo={hero.photo}
        />
        <div className="mt-14">
          <Details items={whyDevmir.items} three />
        </div>
      </Section>

      <Section>
        <Heading
          eyebrow="Where we sell"
          title={activeInMarket.headline}
          text={activeInMarket.paragraph}
        />
        <Channels />
      </Section>

      <Cta title={cta.headline} text={cta.line} href="/contact/?topic=retail-wholesale" />
    </>
  )
}
