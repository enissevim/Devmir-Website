import type { ReactNode } from 'react'
import { Btn, SmartLink } from '@/components/ui/Btn'
import { brandCards, channels, features, type FeatureIcon } from '@/content/shared'

interface TextItem {
  readonly title: string
  readonly text: string
}

interface PageLink {
  readonly label: string
  readonly href: string
}

interface Photo {
  readonly caption?: string
  readonly src: string
  readonly alt: string
  /** CSS object-position, when the subject is off center. */
  readonly position?: string
}

export function Section({
  children,
  cream = false,
  id,
}: {
  children: ReactNode
  cream?: boolean
  id?: string
}) {
  return (
    <section id={id} className={`section ${cream ? 'cream' : ''}`}>
      <div className="wrap">{children}</div>
    </section>
  )
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <section className="pagehero">
      <div className="wrap page-intro">
        <p className="eyebrow !mt-0 !text-[0.77rem]">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

export function Heading({
  eyebrow,
  title,
  text,
  link,
}: {
  eyebrow: string
  title: string
  text?: string
  link?: PageLink
}) {
  return (
    <div className="section-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {text && <p className="subhead">{text}</p>}
      </div>
      {link && (
        <Btn href={link.href} variant="outline">
          {link.label}
        </Btn>
      )}
    </div>
  )
}

export function Split({
  eyebrow,
  title,
  paragraphs,
  ticks,
  photo,
  photoFirst = false,
  children,
}: {
  eyebrow: string
  title: string
  paragraphs: readonly string[]
  ticks?: readonly string[]
  photo: Photo
  photoFirst?: boolean
  children?: ReactNode
}) {
  const image = (
    <img
      src={photo.src}
      alt={photo.alt}
      className={`photo ${photoFirst ? '' : 'min-[900px]:order-2'}`}
      style={photo.position ? { objectPosition: photo.position } : undefined}
      loading="lazy"
      decoding="async"
    />
  )
  const order = photoFirst ? '' : 'min-[900px]:order-2'
  return (
    <div className="split">
      {photo.caption ? (
        <figure className={order}>
          {image}
          <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>
        </figure>
      ) : (
        image
      )}
      <div className="copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {ticks && <Ticks items={ticks} />}
        {children}
      </div>
    </div>
  )
}

export function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className="ticks">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Details({
  items,
  three = false,
}: {
  items: readonly (TextItem & { readonly link?: PageLink })[]
  three?: boolean
}) {
  return (
    <div className={`detail-grid ${three ? 'three' : ''}`}>
      {items.map((item) => (
        <div key={item.title} className="detail">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.link && (
            <SmartLink href={item.link.href} className="textlink">
              {item.link.label}
            </SmartLink>
          )}
        </div>
      ))}
    </div>
  )
}

export function Steps({ items, four = false }: { items: readonly TextItem[]; four?: boolean }) {
  return (
    <ol className={`process ${four ? 'four' : ''}`}>
      {items.map((item) => (
        <li key={item.title} className="step">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

const icons: Record<FeatureIcon, ReactNode> = {
  factory: <path d="M3 21V9l7 4V9l7 4V3h4v18zM7 17h1m4 0h1m4 0h1" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z" />
    </>
  ),
  box: <path d="M3 8l9-5 9 5-9 5zM3 8v9l9 5 9-5V8M12 13v9" />,
  shop: <path d="M3 10h18l-2-6H5zM5 10v11h14V10M9 21v-7h6v7" />,
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="1" />
      <path d="M8 21h8m-4-4v4M8 9h8m-8 4h5" />
    </>
  ),
  truck: (
    <>
      <path d="M8.5 18H14V6H2v12h1.5M14 10h4l4 4v4h-1.5M15.5 18H14" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
    </>
  ),
}

const capabilityIds = {
  factory: 'product-development', globe: 'manufacturing-sourcing', box: 'wholesale',
  shop: 'retail-development', screen: 'ecommerce', truck: 'fulfillment',
}

export function Features({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="feature-grid">
      {features.map((feature) => (
        <div key={feature.title} id={detailed ? capabilityIds[feature.icon] : undefined} className="feature">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {icons[feature.icon]}
          </svg>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
        </div>
      ))}
    </div>
  )
}

export function Channels() {
  return (
    <ul className="market-row">
      {channels.map((channel) => (
        <li key={channel.name} className="market">
          <img src={channel.logo} alt={channel.name} style={{ height: channel.height }} />
        </li>
      ))}
      <li className="market private-label">Private Label <span>for our customers</span></li>
    </ul>
  )
}

export function BrandCards() {
  return (
    <div className="brand-grid">
      {brandCards.map((brand) => (
        <article key={brand.name} className="brand-card">
          <img src={brand.image} alt={brand.imageAlt} className="photo" loading="lazy" decoding="async" />
          <div className="inside">
            <p className="eyebrow">{brand.eyebrow}</p>
            <h3>{brand.name}</h3>
            <p>{brand.text}</p>
            <ul className="pills">
              {brand.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="actions !mt-6 gap-x-6">
              <Btn href={brand.page}>{`Explore ${brand.name}`}</Btn>
              <SmartLink href={brand.store} className="textlink">
                Visit store<span className="sr-only">, {brand.name}</span>
              </SmartLink>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export function Cta({
  title,
  text,
  label = 'Partner With Devmir',
  href = '/contact/',
}: {
  title: string
  text: string
  label?: string
  href?: string
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <p className="eyebrow">Let's work together</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Btn href={href} variant="gold">
          {label}
        </Btn>
      </div>
    </section>
  )
}
