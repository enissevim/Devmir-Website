import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { whereWeSell } from '@/content/shared'

export function WhereWeSell() {
  return (
    <Section variant="white" ariaLabelledby="where-we-sell-heading">
      <Container>
        <Reveal className="text-center">
          <SectionHeader id="where-we-sell-heading" title={whereWeSell.headline} align="center" />
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 lg:gap-x-16">
            {whereWeSell.retailers.map((retailer) => (
              <li key={retailer} className="font-display text-xl font-semibold text-navy lg:text-2xl">
                {retailer}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-base text-muted">{whereWeSell.caption}</p>
        </Reveal>
      </Container>
    </Section>
  )
}
