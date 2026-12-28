import { PageMeta } from '@/components/seo/PageMeta'
import { Button } from '@/components/ui/Button'
import { Channels } from '@/components/ui/Channels'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { IntroActions } from '@/components/ui/IntroActions'
import { PageIntro } from '@/components/ui/PageIntro'
import { PhotoTrio } from '@/components/ui/PhotoTrio'
import { Section } from '@/components/ui/Section'
import { SplitList } from '@/components/ui/SplitList'
import { StepList } from '@/components/ui/StepList'
import { wearSierraContent, wearSierraMeta } from '@/content/wear-sierra'

export function WearSierraPage() {
  const { hero, process, brands, cta } = wearSierraContent

  return (
    <>
      <PageMeta {...wearSierraMeta} />

      <PageIntro
        id="wear-sierra-heading"
        headline={hero.headline}
        media={<PhotoTrio {...hero.photos} />}
      >
        <p>{hero.paragraph}</p>
        <IntroActions primary={hero.primaryCta} secondary={hero.secondaryCta} />
      </PageIntro>

      <Section ariaLabelledby="process-heading">
        <Container>
          <SplitList id="process-heading" title={process.headline} text={process.text}>
            <StepList steps={process.steps} />
          </SplitList>
        </Container>
      </Section>

      <Channels variant="surface" />

      <Section ariaLabelledby="brands-heading">
        <Container>
          <SplitList
            id="brands-heading"
            title={brands.headline}
            text={brands.text}
            action={
              <Button as="a" href={brands.cta.href}>
                {brands.cta.label}
              </Button>
            }
          >
            <ul className="grid grid-cols-2 gap-x-8 font-display text-lg sm:grid-cols-3 lg:gap-x-10 font-semibold text-navy">
              {brands.items.map((item) => (
                <li key={item} className="border-t border-border py-4">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-base text-muted">{brands.note}</p>
          </SplitList>
        </Container>
      </Section>

      <ContactBand headline={cta.headline} line={cta.line} />
    </>
  )
}
