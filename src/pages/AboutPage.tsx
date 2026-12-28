import { PageMeta } from '@/components/seo/PageMeta'
import {
  BrandCards,
  Cta,
  Details,
  Heading,
  PageHero,
  Section,
  Split,
  Ticks,
} from '@/components/ui/Blocks'
import { aboutContent, aboutMeta } from '@/content/about'
import { generalCta, givingBack } from '@/content/shared'

export function AboutPage() {
  const { hero, foundation, perspective, video, tradeShows, values, brands } = aboutContent

  return (
    <>
      <PageMeta {...aboutMeta} />
      <PageHero {...hero} />

      <Section>
        <Split {...foundation} photoFirst />
      </Section>

      <Section cream>
        <Heading eyebrow={perspective.eyebrow} title={perspective.title} />
        <div className="duo">
          {perspective.sides.map((side) => (
            <div key={side.title}>
              <h3>{side.title}</h3>
              <p>{side.text}</p>
              <Ticks items={side.ticks} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Heading eyebrow={video.eyebrow} title={video.headline} text={video.paragraph} />
        <video
          src={video.src}
          poster={video.poster}
          width={1280}
          height={720}
          controls
          muted
          playsInline
          preload="metadata"
          aria-label={video.label}
          className="aspect-video h-auto w-full bg-deep object-contain"
        />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {video.photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="aspect-[3/2] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </Section>

      <Section cream>
        <div className="grid items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2 lg:max-w-[640px]">
            <p className="eyebrow">{tradeShows.eyebrow}</p>
            <h2>{tradeShows.headline}</h2>
            <p className="mt-5">{tradeShows.text}</p>
          </div>
          {tradeShows.photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="aspect-[3/2] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </Section>

      <Section>
        <Heading eyebrow={values.eyebrow} title={values.headline} />
        <Details items={values.items} three />
      </Section>

      <Section cream>
        <Heading {...brands} />
        <BrandCards />
      </Section>

      <Section>
        <div className="max-w-[760px]">
          <p className="eyebrow">{givingBack.eyebrow}</p>
          <h2>{givingBack.headline}</h2>
          <p className="mt-5 text-[1.1rem]">{givingBack.text}</p>
        </div>
      </Section>

      <Cta {...generalCta} />
    </>
  )
}
