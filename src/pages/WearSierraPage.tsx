import { BrandPartners } from '@/components/ui/BrandPartners'
import { PageMeta } from '@/components/seo/PageMeta'
import { Channels, Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { wearSierraContent, wearSierraMeta } from '@/content/wear-sierra'

export function WearSierraPage() {
  const { hero, retail, network, brands, support, cta } = wearSierraContent

  return (
    <>
      <PageMeta {...wearSierraMeta} />
      <PageHero {...hero} />

      <Section>
        <Split {...retail}>
          <div className="actions">
            <Btn href="https://www.wearsierra.com/">Visit WearSierra.com</Btn>
            <Btn href="/contact/?topic=brand-partnership" variant="outline">
              Become a Brand Partner
            </Btn>
          </div>
        </Split>
      </Section>

      <Section cream>
        <Heading {...network} />
        <Channels />
      </Section>

      <Section>
        <Heading eyebrow={brands.eyebrow} title={brands.title} text={brands.text} />
        <div className="featured-brands">
          <BrandPartners />
        </div>
      </Section>

      <Section cream>
        <Heading eyebrow={support.eyebrow} title={support.title} />
        <Details items={support.items} />
      </Section>

      <Cta {...cta} />
    </>
  )
}
