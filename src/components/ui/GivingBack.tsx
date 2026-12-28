import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { givingBack } from '@/content/shared'

export function GivingBack() {
  return (
    <Section variant="surface" ariaLabelledby="giving-back-heading">
      <Container>
        <div className="mx-auto max-w-[680px] text-center">
          <SectionHeader id="giving-back-heading" title={givingBack.headline} align="center" />
          <p className="mt-5 type-body text-muted">{givingBack.text}</p>
        </div>
      </Container>
    </Section>
  )
}
