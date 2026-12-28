import { PageMeta } from '@/components/seo/PageMeta'
import { Button } from '@/components/ui/Button'
import { ContactBand } from '@/components/ui/ContactBand'
import { Container } from '@/components/ui/Container'
import { IntroActions } from '@/components/ui/IntroActions'
import { PageIntro } from '@/components/ui/PageIntro'
import { PlainList } from '@/components/ui/PlainList'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SplitList } from '@/components/ui/SplitList'
import { StepList } from '@/components/ui/StepList'
import { capabilitiesContent, capabilitiesMeta } from '@/content/capabilities'

export function CapabilitiesPage() {
  const { hero, stages, global, ecommerce, cta } = capabilitiesContent

  return (
    <>
      <PageMeta {...capabilitiesMeta} />

      <PageIntro
        id="capabilities-heading"
        headline={hero.headline}
        media={
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={1280}
            height={720}
            fetchPriority="high"
            className="h-64 w-full rounded-xl object-cover md:h-[26rem]"
          />
        }
      >
        <p>{hero.paragraph}</p>
        <IntroActions primary={hero.primaryCta} secondary={hero.secondaryCta} />
      </PageIntro>

      <Section id="stages" ariaLabelledby="stages-heading">
        <Container>
          <div className="max-w-[44rem]">
            <SectionHeader id="stages-heading" title={stages.headline} />
            <p className="mt-5 type-body text-muted">{stages.text}</p>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-3">
            {stages.groups.map((group) => (
              <div key={group.title} className="border-t-2 border-accent pt-6">
                <h3 className="font-display text-3xl font-semibold text-accent">{group.title}</h3>
                <ul className="mt-7 grid gap-x-10 gap-y-7 sm:max-lg:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item.title}>
                      <h4 className="font-display text-xl font-semibold text-navy">{item.title}</h4>
                      <p className="mt-2 text-base leading-relaxed text-muted">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="deep" ariaLabelledby="global-heading">
        <Container>
          <SplitList id="global-heading" title={global.headline} text={global.text} light>
            <StepList steps={global.steps} dark />
          </SplitList>
        </Container>
      </Section>

      <Section ariaLabelledby="ecommerce-heading">
        <Container>
          <SplitList
            id="ecommerce-heading"
            title={ecommerce.headline}
            text={ecommerce.text}
            action={
              <Button as="a" href={ecommerce.cta.href}>
                {ecommerce.cta.label}
              </Button>
            }
          >
            <PlainList items={ecommerce.items} columns={2} />
          </SplitList>
        </Container>
      </Section>

      <ContactBand headline={cta.headline} line={cta.line} />
    </>
  )
}
