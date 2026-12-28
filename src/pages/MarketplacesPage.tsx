import { PageMeta } from '@/components/seo/PageMeta'
import { Channels, Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { marketplacesContent, marketplacesMeta } from '@/content/marketplaces'

export function MarketplacesPage() {
  const { hero, network, wearSierra, expertise, cta } = marketplacesContent

  return (
    <>
      <PageMeta {...marketplacesMeta} />
      <PageHero {...hero} />

      <Section>
        <Heading eyebrow={network.eyebrow} title={network.title} text={network.text} />
        <Channels />
        <p className="mt-5">{network.note}</p>
      </Section>

      <Section cream>
        <Split {...wearSierra} photoFirst>
          <div className="actions">
            <Btn href="/wear-sierra/">Explore Wear Sierra</Btn>
            <Btn href="https://www.wearsierra.com/" variant="outline">
              Visit WearSierra.com
            </Btn>
          </div>
        </Split>
      </Section>

      <Section>
        <Heading eyebrow={expertise.eyebrow} title={expertise.title} />
        <Details items={expertise.items} />
      </Section>

      <Cta {...cta} />
    </>
  )
}
