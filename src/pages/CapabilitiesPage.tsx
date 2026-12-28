import { PageMeta } from '@/components/seo/PageMeta'
import { Cta, Features, Heading, PageHero, Section, Split, Steps } from '@/components/ui/Blocks'
import { Btn } from '@/components/ui/Btn'
import { capabilitiesContent, capabilitiesMeta } from '@/content/capabilities'
import { generalCta } from '@/content/shared'

export function CapabilitiesPage() {
  const { hero, core, privateLabel, journey } = capabilitiesContent

  return (
    <>
      <PageMeta {...capabilitiesMeta} />
      <PageHero {...hero} />

      <Section>
        <Heading {...core} />
        <Features />
      </Section>

      <Section cream>
        <Split {...privateLabel}>
          <div className="actions">
            <Btn href="/contact/?topic=private-label">Discuss Your Product</Btn>
          </div>
        </Split>
      </Section>

      <Section>
        <Heading eyebrow={journey.eyebrow} title={journey.title} />
        <Steps items={journey.steps} />
      </Section>

      <Cta {...generalCta} />
    </>
  )
}
