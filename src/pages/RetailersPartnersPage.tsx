import { PageMeta } from '@/components/seo/PageMeta'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { IntroActions } from '@/components/ui/IntroActions'
import { PageIntro } from '@/components/ui/PageIntro'
import { PlainList } from '@/components/ui/PlainList'
import { RetailerStrip } from '@/components/ui/RetailerStrip'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { retailersContent, retailersMeta } from '@/content/retailers-partners'

export function RetailersPartnersPage() {
  const { hero, whatWeOffer, whyDevmir, activeInMarket, cta } = retailersContent

  return (
    <>
      <PageMeta {...retailersMeta} />

      <PageIntro
        id="retailers-heading"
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

      <Section id="what-we-offer" ariaLabelledby="what-we-offer-heading">
        <Container>
          <div className="max-w-[44rem]">
            <SectionHeader id="what-we-offer-heading" title={whatWeOffer.headline} />
            <p className="mt-5 type-body text-muted">{whatWeOffer.intro}</p>
          </div>
          <div className="mt-12">
            <PlainList items={whatWeOffer.items} />
          </div>
        </Container>
      </Section>

      <Section variant="surface" ariaLabelledby="why-devmir-heading">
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

      <Section className="pb-8 lg:pb-12" ariaLabelledby="active-heading">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <SectionHeader id="active-heading" title={activeInMarket.headline} />
            <p className="type-body text-muted">{activeInMarket.paragraph}</p>
          </div>
        </Container>
      </Section>
      <RetailerStrip caption />

      <ContactBand headline={cta.headline} line={cta.line} />
    </>
  )
}
