import { PageMeta } from '@/components/seo/PageMeta'
import { Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { givingBack } from '@/content/shared'
import { sierraSocksContent, sierraSocksMeta } from '@/content/sierra-socks'

export function SierraSocksPage() {
  const { hero, foundation, programs, range, cta } = sierraSocksContent

  return (
    <>
      <PageMeta {...sierraSocksMeta} />
      <PageHero {...hero} />

      <Section>
        <Split {...foundation} photoFirst>
          <div className="actions">
            <Btn href="https://www.sierrasocks.com/">Shop Sierra Socks</Btn>
            <Btn href="/contact/?topic=retail-wholesale" variant="outline">
              Wholesale Inquiry
            </Btn>
          </div>
        </Split>
      </Section>

      <Section cream>
        <Heading eyebrow={programs.eyebrow} title={programs.title} />
        <Details items={programs.items} />
      </Section>

      <Section>
        <Split {...range} />
      </Section>

      <Section cream>
        <div className="max-w-[760px]">
          <p className="eyebrow">{givingBack.eyebrow}</p>
          <h2>{givingBack.headline}</h2>
          <p className="mt-5 text-[1.1rem]">{givingBack.text}</p>
        </div>
      </Section>

      <Cta {...cta} />
    </>
  )
}
