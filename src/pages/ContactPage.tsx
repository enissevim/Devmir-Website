import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import { PageMeta } from '@/components/seo/PageMeta'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { submitNetlifyForm } from '@/lib/netlifyForm'
import { site } from '@/content/site'
import { contactContent, contactMeta } from '@/content/contact'

const requiredMessages: Record<string, string> = {
  name: 'Please add your name.',
  email: 'Please add your email so we can reply.',
  help: 'Please choose the closest option.',
  message: 'Please write a short message.',
}

function findFieldErrors(form: HTMLFormElement): Record<string, string> {
  const errors: Record<string, string> = {}
  const data = new FormData(form)
  for (const [name, message] of Object.entries(requiredMessages)) {
    if (!String(data.get(name) ?? '').trim()) errors[name] = message
  }
  const email = form.elements.namedItem('email')
  if (!errors.email && email instanceof HTMLInputElement && !email.validity.valid) {
    errors.email = 'Please check this email address. It should look like name@example.com.'
  }
  return errors
}

function FieldError({ name, errors }: { name: string; errors: Record<string, string> }) {
  if (!errors[name]) return null
  return (
    <p id={`${name}-error`} className="mt-2 text-base text-danger">
      {errors[name]}
    </p>
  )
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const submittingRef = useRef(false)
  const successRef = useRef<HTMLDivElement>(null)
  const { contact } = site
  const content = contactContent

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: contact.company,
    telephone: contact.phone,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.zip,
      addressCountry: 'US',
    },
  }

  useEffect(() => {
    if (submitted) successRef.current?.focus()
  }, [submitted])

  function clearFieldError(name: string) {
    setFieldErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (submittingRef.current) return

    setError(null)

    const invalid = findFieldErrors(event.currentTarget)
    setFieldErrors(invalid)
    const firstInvalid = Object.keys(invalid)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    if (import.meta.env.DEV) {
      setError(
        'Contact form submissions are processed on the deployed Netlify site. Please email veli@devmir.com directly.',
      )
      return
    }

    submittingRef.current = true
    setSubmitting(true)

    const form = event.currentTarget

    try {
      await submitNetlifyForm(form)
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please email us directly at veli@devmir.com.')
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta {...contactMeta} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      </Helmet>

      <Section variant="white" ariaLabelledby="contact-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h1
                id="contact-heading"
                className="font-display text-[clamp(2.75rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-navy text-balance"
              >
                {content.hero.headline}
              </h1>
              <p className="mt-7 type-body text-muted">{content.hero.paragraph}</p>
              <address className="mt-10 border-t border-border pt-8 space-y-4 not-italic">
                <p className="text-base leading-relaxed text-muted">
                  <span className="font-semibold text-navy">{contact.company}</span>
                  <br />
                  {contact.address.street}
                  <br />
                  {contact.address.city}, {contact.address.state} {contact.address.zip}
                  <br />
                  {contact.address.country}
                </p>
                <p>
                  <a
                    href={contact.phoneHref}
                    className="text-base font-medium text-charcoal transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 inline-block py-1.5"
                  >
                    {contact.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={contact.emailHref}
                    className="text-base font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 inline-block py-1.5"
                  >
                    {contact.email}
                  </a>
                </p>
              </address>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div
                  className="rounded-2xl bg-surface p-6 sm:p-10"
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                >
                  <p className="font-display text-xl font-semibold text-navy">Message sent</p>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {content.form.successMessage}
                  </p>
                </div>
              ) : (
                <form
                  name={content.form.name}
                  method="POST"
                  action="/"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6 rounded-2xl bg-surface p-6 sm:p-10"
                >
                  <input type="hidden" name="form-name" value={content.form.name} />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-base font-medium text-charcoal">
                        Name
                      </label>
                      <input
                        id="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                        onChange={() => clearFieldError('name')}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        className="w-full rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                      />
                      <FieldError name="name" errors={fieldErrors} />
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-2 block text-base font-medium text-charcoal">
                        Company <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        className="w-full rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-base font-medium text-charcoal">
                        Email
                      </label>
                      <input
                        id="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                        onChange={() => clearFieldError('email')}
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="w-full rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                      />
                      <FieldError name="email" errors={fieldErrors} />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-base font-medium text-charcoal">
                        Phone <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="w-full rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="help" className="mb-2 block text-base font-medium text-charcoal">
                      {content.form.helpLabel}
                    </label>
                    <select
                      id="help"
                      aria-invalid={Boolean(fieldErrors.help)}
                      aria-describedby={fieldErrors.help ? 'help-error' : undefined}
                      onChange={() => clearFieldError('help')}
                      name="help"
                      required
                      className="field-select w-full rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select one
                      </option>
                      {content.form.fields.helpOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <FieldError name="help" errors={fieldErrors} />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-base font-medium text-charcoal">
                      {content.form.businessLabel}
                    </label>
                    <textarea
                      id="message"
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      onChange={() => clearFieldError('message')}
                      name="message"
                      rows={5}
                      required
                      className="w-full resize-y rounded-md border border-field bg-white px-4 py-3 text-base text-charcoal focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 aria-invalid:border-danger"
                    />
                    <FieldError name="message" errors={fieldErrors} />
                  </div>

                  <Button type="submit" variant="primary" disabled={submitting} className="min-w-40">
                    {submitting ? 'Sending...' : content.form.submitLabel}
                  </Button>

                  {error && (
                    <p className="text-base font-medium text-danger" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
