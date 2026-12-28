import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'

interface PageIntroProps {
  id: string
  headline: string
  children: ReactNode
  /** Sits half on the green band and half on the page below it. */
  media?: ReactNode
}

export function PageIntro({ id, headline, children, media }: PageIntroProps) {
  return (
    <section aria-labelledby={id}>
      <div
        className={`bg-deep pt-12 text-white lg:pt-20 ${media ? 'pb-40 lg:pb-56' : 'pb-12 lg:pb-20'}`}
      >
        <Container>
          <div className="page-intro grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16">
            <h1
              id={id}
              className="font-display text-[clamp(2.625rem,5.2vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white text-balance"
            >
              {headline}
            </h1>
            <div className="max-w-[34rem] space-y-4 type-body text-on-deep">{children}</div>
          </div>
        </Container>
      </div>
      {media && <Container className="-mt-28 lg:-mt-40">{media}</Container>}
    </section>
  )
}
