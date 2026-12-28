import { PageMeta } from '@/components/seo/PageMeta'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { GivingBack } from '@/components/ui/GivingBack'
import { IntroActions } from '@/components/ui/IntroActions'
import { PageIntro } from '@/components/ui/PageIntro'
import { PhotoTrio } from '@/components/ui/PhotoTrio'
import { PlainList } from '@/components/ui/PlainList'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { sierraSocksContent, sierraSocksMeta } from '@/content/sierra-socks'

export function SierraSocksPage() {
  const { hero, business, range, cta } = sierraSocksContent

  return (
    <>
      <PageMeta {...sierraSocksMeta} />

      <PageIntro
        id="sierra-socks-heading"
        headline={hero.headline}
        media={<PhotoTrio {...hero.photos} />}
      >
        <p>{hero.paragraph}</p>
        <IntroActions primary={hero.primaryCta} secondary={hero.secondaryCta} />
      </PageIntro>

      <Section ariaLabelledby="business-heading">
        <Container>
          <SectionHeader id="business-heading" title={business.headline} />
          <div className="mt-10">
            <PlainList items={business.items} />
          </div>
        </Container>
      </Section>

      <Section className="pt-0 lg:pt-0" ariaLabelledby="range-heading">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[320px_1fr] lg:gap-20">
            <img
              src={range.image}
              alt={range.imageAlt}
              width={1280}
              height={960}
              className="aspect-[4/3] w-full rounded-2xl object-cover object-[79%_50%] md:aspect-[3/4]"
              loading="lazy"
              decoding="async"
            />
            <div className="max-w-[42rem]">
              <SectionHeader id="range-heading" title={range.headline} />
              <p className="mt-5 type-body text-muted">{range.text}</p>
              <ul className="mt-8 grid gap-x-10 gap-y-3.5 type-body text-navy sm:grid-cols-2">
                {range.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <GivingBack />

      <ContactBand headline={cta.headline} line={cta.line} />
    </>
  )
}
