import { PageMeta } from '@/components/seo/PageMeta'
import { Channels, Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { marketplacesContent, marketplacesMeta } from '@/content/marketplaces'

import brandSheet from '@/assets/images/brands-partners.png'

// Each viewBox isolates one mark in the original 1368 x 968 brand sheet.
const featuredBrands = [
  ['Marezze', '-34 17 320 220'],
  ['KRM Home & Textile', '322 17 318 220'],
  ['Floral H monogram', '676 17 320 220'],
  ['Anyco', '1030 17 322 220'],
  ['Moda Fabrik', '-34 238 320 220'],
  ['Lusso Beni', '321 238 320 220'],
  ['Shop 2B Cool', '676 238 320 220'],
  ['Wear Sierra Handmade Natural Bar Soap', '1031 238 320 220'],
  ['Batamex', '-27 497 320 220'],
  ['Dore', '329 497 320 220'],
  ['D2 Home', '684 497 320 220'],
  ['Kechmeck', '1038 497 320 220'],
  ['Odelon', '-26 718 320 220'],
  ['Sierra Socks', '330 718 320 220'],
  ['William & Harry', '684 718 320 220'],
] as const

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
        <div className="featured-brands">
          <h3 className="eyebrow">Featured brands</h3>
          <ul>
            {featuredBrands.map(([name, viewBox]) => (
              <li key={name}>
                <svg role="img" aria-label={name} viewBox={viewBox} overflow="hidden">
                  <image href={brandSheet} width="1368" height="968" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <Heading eyebrow={expertise.eyebrow} title={expertise.title} />
        <Details items={expertise.items} />
      </Section>

      <Cta {...cta} />
    </>
  )
}
