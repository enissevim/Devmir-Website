import { AnkaraOffice } from '@/components/AnkaraOffice'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { PageMeta } from '@/components/seo/PageMeta'
import signImage from '@/assets/images/devmir-sign.jpg'
import { PageHero, Section } from '@/components/ui/Blocks'
import { SmartLink } from '@/components/ui/Btn'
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
    <p id={`${name}-error`} className="mt-2 text-base !text-danger">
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
  const [searchParams] = useSearchParams()
  const topic = searchParams.get('topic')
  const startingTopic = content.form.fields.helpOptions.some((option) => option.value === topic)
    ? (topic ?? '')
    : ''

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
        'Contact form submissions are processed on the deployed Netlify site. Please email info@devmir.com directly.',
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
      setError('Something went wrong. Please email us directly at info@devmir.com.')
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

      <PageHero {...content.hero} />

      <Section>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[70px]">
            <div>
              <p className="eyebrow">{content.intro.eyebrow}</p>
              <h2 className="!text-[2.6rem]">{content.intro.title}</h2>
              <p className="subhead">{content.intro.text}</p>
              <img
                src={signImage}
                alt="The Devmir sign beside the front door at number 136"
                width={1100}
                height={733}
                className="mt-7 h-auto w-full"
              />
              <div className="cream" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 1, background: '#dcd8cd' }}>
                <address className="cream not-italic" style={{ padding: '20px 14px', fontSize: 15, lineHeight: 1.55, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: 22 }}>U.S. Office</h3>
                  <div style={{ margin: '10px 0 12px', flex: 1 }}>
                    {contact.company}<br />
                    {contact.address.street}<br />
                    {contact.address.city}, {contact.address.state} {contact.address.zip}<br />
                    {contact.address.country}
                  </div>
                  <a href={contact.phoneHref} className="text-accent underline">{contact.phone}</a>
                  <a href={contact.emailHref} className="text-accent underline">{contact.email}</a>
                </address>
                <AnkaraOffice paired />
              </div>
              <p className="mt-5">
                Shopping for yourself? Visit{' '}
                <SmartLink href="https://www.sierrasocks.com/" className="textlink">
                  Sierra Socks
                </SmartLink>{' '}
                or{' '}
                <SmartLink href="https://www.wearsierra.com/" className="textlink">
                  Wear Sierra
                </SmartLink>
                .
              </p>
            </div>

            <div>
              {submitted ? (
                <div
                  className="cream p-6 sm:p-10"
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                >
                  <p className="font-display text-3xl !text-accent">Message sent</p>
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
                  className="form space-y-6"
                >
                  <h3>Business inquiry</h3>
                  <input type="hidden" name="form-name" value={content.form.name} />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name">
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
                      />
                      <FieldError name="name" errors={fieldErrors} />
                    </div>
                    <div>
                      <label htmlFor="company">
                        Company <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email">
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
                      />
                      <FieldError name="email" errors={fieldErrors} />
                    </div>
                    <div>
                      <label htmlFor="phone">
                        Phone <span className="font-normal text-muted">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="help">
                      {content.form.helpLabel}
                    </label>
                    <select
                      id="help"
                      aria-invalid={Boolean(fieldErrors.help)}
                      aria-describedby={fieldErrors.help ? 'help-error' : undefined}
                      onChange={() => clearFieldError('help')}
                      name="help"
                      required
                      className="field-select"
                      key={startingTopic}
                      defaultValue={startingTopic}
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
                    <label htmlFor="message">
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
                      className="resize-y"
                    />
                    <FieldError name="message" errors={fieldErrors} />
                  </div>

                  <button type="submit" disabled={submitting} className="btn pressable min-w-40">
                    {submitting ? 'Sending...' : content.form.submitLabel}
                  </button>

                  {error && (
                    <p className="text-base font-bold !text-danger" role="alert">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
      </Section>
    </>
  )
}
