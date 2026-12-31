import { AnkaraOffice } from '@/components/AnkaraOffice'
import { PageMeta } from '@/components/seo/PageMeta'
import { Cta, Details, Heading, PageHero, Section, Split } from '@/components/ui/Blocks'
import { operationsContent, operationsMeta } from '@/content/operations'

export function OperationsPage() {
  const { hero, sourcing, us, entry, cta } = operationsContent

  return (
    <>
      <PageMeta {...operationsMeta} />
      <PageHero {...hero} />

      <Section>
        <Split {...sourcing} photoFirst><AnkaraOffice /></Split>
      </Section>

      <Section cream>
        <Split {...us} />
      </Section>

      <Section>
        <Heading eyebrow={entry.eyebrow} title={entry.title} link={entry.link} />
        <Details items={entry.items} />
      </Section>

      <Cta {...cta} />
    </>
  )
}
