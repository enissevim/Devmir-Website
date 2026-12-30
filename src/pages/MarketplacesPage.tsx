import { PageMeta } from '@/components/seo/PageMeta'
import { Channels, Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { marketplacesContent, marketplacesMeta } from '@/content/marketplaces'

import logo1 from '@/assets/logos/vendors/penti.jpeg'
import logo2 from '@/assets/logos/vendors/kurt-river.jpeg'
import logo3 from '@/assets/logos/vendors/odelon.jpeg'
import logo4 from '@/assets/logos/vendors/marezze.jpeg'
import logo5 from '@/assets/logos/vendors/batamex.png'
import logo6 from '@/assets/logos/vendors/kechmeck.jpeg'
import logo7 from '@/assets/logos/vendors/lusso-beni.png'
import logo8 from '@/assets/logos/vendors/d2-home.png'
import logo9 from '@/assets/logos/vendors/moda-fabrik.png'
import logo10 from '@/assets/logos/vendors/shop-2b-cool.png'
import logo11 from '@/assets/logos/vendors/fir-design.png'
import logo12 from '@/assets/logos/vendors/ozzy-kids.png'
import logo13 from '@/assets/logos/vendors/sierra-socks.jpeg'
import logo14 from '@/assets/logos/vendors/colorful-scarves.jpeg'
import logo15 from '@/assets/logos/vendors/dore.png'
import logo16 from '@/assets/logos/vendors/william-harry.jpeg'
import logo17 from '@/assets/logos/vendors/wear-sierra-handmade-natural-bar-soap.jpeg'
import logo18 from '@/assets/logos/vendors/hulya-dolu.jpeg'
import logo19 from '@/assets/logos/vendors/stoffa.jpeg'
import logo20 from '@/assets/logos/vendors/krm-home-textile.jpeg'
import logo21 from '@/assets/logos/vendors/anyco.jpeg'

const featuredBrands = [
  { name: 'Penti', logo: logo1 },
  { name: 'Kurt River', logo: logo2 },
  { name: 'Odelon', logo: logo3 },
  { name: 'Marezze', logo: logo4 },
  { name: 'Batamex', logo: logo5 },
  { name: 'Kechmeck', logo: logo6 },
  { name: 'Lusso Beni', logo: logo7 },
  { name: 'D2 Home', logo: logo8 },
  { name: 'Moda Fabrik', logo: logo9 },
  { name: 'Shop 2B Cool', logo: logo10 },
  { name: 'Fir Design', logo: logo11 },
  { name: 'Ozzy Kids', logo: logo12 },
  { name: 'Sierra Socks', logo: logo13 },
  { name: 'Colorful scarves', logo: logo14 },
  { name: 'Dore', logo: logo15 },
  { name: 'William & Harry', logo: logo16 },
  { name: 'Wear Sierra Handmade Natural Bar Soap', logo: logo17 },
  { name: 'Hulya Dolu', logo: logo18 },
  { name: 'Stoffa', logo: logo19 },
  { name: 'KRM Home & Textile', logo: logo20 },
  { name: 'Anyco', logo: logo21 },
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
          <h3 className="eyebrow">Trusted Brand Partners</h3>
          <ul>
            {featuredBrands.map(({ name, logo }) => (
              <li key={name}>
                <img src={logo} alt={name} loading="lazy" />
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
