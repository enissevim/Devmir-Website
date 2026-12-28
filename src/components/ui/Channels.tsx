import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { channels } from '@/content/shared'

export function Channels({ variant = 'white' }: { variant?: 'white' | 'surface' }) {
  return (
    <Section variant={variant} id="where-we-sell" ariaLabelledby="where-we-sell-heading">
      <Container>
        <div className="max-w-[44rem]">
          <SectionHeader id="where-we-sell-heading" title={channels.headline} />
          <p className="mt-5 type-body text-muted">{channels.text}</p>
        </div>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-[1fr_2fr]">
          {channels.groups.map((group) => (
            <div key={group.title} className="border-t-2 border-accent pt-5">
              <h3 className="text-base font-medium text-muted">{group.title}</h3>
              <ul className={`mt-4 grid gap-x-8 gap-y-2.5 font-display text-xl font-semibold text-navy ${
                  group.items.length > 5 ? 'grid-cols-2 lg:grid-cols-4' : ''
                }`}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
