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
        <Features detailed />
        <div id="quality-control" className="mt-10 border-t border-border pt-6">
          <h3>Quality Control</h3>
          <p className="mt-3">Our sourcing team works with factory partners to align production with your product specifications, materials, packaging, and labeling requirements.</p>
        </div>
      </Section>

      <Section cream id="private-label">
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
