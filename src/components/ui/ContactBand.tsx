import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { contactBand } from '@/content/shared'
import { site } from '@/content/site'

export function ContactBand() {
  const { contact } = site

  return (
    <Section variant="accent" ariaLabelledby="contact-band-heading">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionHeader
            id="contact-band-heading"
            title={contactBand.headline}
            align="center"
            light
          />
          <p className="mt-5 type-body text-white/80">{contactBand.line}</p>
          <div className="mt-9">
            <Button as="a" href={contactBand.cta.href} variant="light">
              {contactBand.cta.label}
            </Button>
          </div>
          <p className="mt-8 text-base text-white/80">
            Or call{' '}
            <a
              href={contact.phoneHref}
              className="font-medium text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {contact.phone}
            </a>
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
