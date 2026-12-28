import { PageMeta } from '@/components/seo/PageMeta'
import {
  BrandCards,
  Channels,
  Cta,
  Details,
  Features,
  Heading,
  Section,
  Split,
  Steps,
} from '@/components/ui/Blocks'
import { Btn, SmartLink } from '@/components/ui/Btn'
import { homeContent, homeMeta } from '@/content/home'
import { generalCta } from '@/content/shared'

export function HomePage() {
  const { hero, stats, whoWeAre, whatWeDo, operations, marketEntry, marketplaces, brands, partners } =
    homeContent

  return (
    <>
      <PageMeta {...homeMeta} />

      <section className="hero">
        <img src={hero.image} alt="" width={1938} height={1334} fetchPriority="high" />
        <div className="wrap">
          <div className="hero-copy page-intro">
            <p className="eyebrow !mt-0 !text-[0.77rem]">{hero.eyebrow}</p>
            <h1>
              {hero.headline} <em>{hero.headlineGold}</em>
            </h1>
            <p>{hero.text}</p>
            <div className="actions">
              <Btn href="/capabilities/" variant="gold">
                Explore Our Capabilities
              </Btn>
              <Btn href="/contact/" variant="light">
                Partner With Us
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <div className="stats">
        <ul className="wrap">
          {stats.map((stat) => (
            <li key={stat.title}>
              <strong>{stat.title}</strong>
              <span>{stat.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <Section>
        <Split {...whoWeAre} photoFirst>
          <SmartLink href="/about/" className="textlink mt-6">
            Our story and experience
          </SmartLink>
        </Split>
      </Section>

      <Section cream>
        <Heading {...whatWeDo} />
        <Features />
      </Section>

      <Section>
        <Split {...operations}>
          <SmartLink href="/global-operations/" className="textlink mt-6">
            Explore global operations
          </SmartLink>
        </Split>
      </Section>

      <section className="band">
        <div className="wrap">
          <div className="max-w-[820px]">
            <p className="eyebrow">{marketEntry.eyebrow}</p>
            <h2>{marketEntry.title}</h2>
            <p className="text-[1.1rem]">{marketEntry.text}</p>
          </div>
          <Steps items={marketEntry.steps} four />
          <div className="actions">
            <Btn href="/u-s-market-entry/" variant="gold">
              See U.S. Market Entry
            </Btn>
          </div>
        </div>
      </section>

      <Section cream>
        <Heading {...marketplaces} />
        <Channels />
      </Section>

      <Section id="our-brands">
        <Heading {...brands} />
        <BrandCards />
      </Section>

      <Section cream>
        <Heading eyebrow={partners.eyebrow} title={partners.title} />
        <Details items={partners.items} />
      </Section>

      <Cta {...generalCta} />
    </>
  )
}
