import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { contactBand } from '@/content/shared'
import { site } from '@/content/site'

interface ContactBandProps {
  headline?: string
  line?: string
}

export function ContactBand({
  headline = contactBand.headline,
  line = contactBand.line,
}: ContactBandProps) {
  const { contact } = site

  return (
    <Section variant="deep" ariaLabelledby="contact-band-heading">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeader
            id="contact-band-heading"
            title={headline}
            align="center"
            light
          />
          <p className="mt-5 type-body text-on-deep">{line}</p>
          <div className="mt-9">
            <Button as="a" href={contactBand.cta.href} variant="light">
              {contactBand.cta.label}
            </Button>
          </div>
          <p className="mt-8 text-base text-on-deep">
            Or call{' '}
            <a
              href={contact.phoneHref}
              className="font-medium text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {contact.phone}
            </a>
          </p>
        </div>
      </Container>
    </Section>
  )
}
