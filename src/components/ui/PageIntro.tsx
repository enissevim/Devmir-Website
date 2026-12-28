import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { RevealOnLoad } from '@/components/ui/Reveal'

interface PageIntroProps {
  id: string
  headline: string
  children: ReactNode
  media: ReactNode
}

export function PageIntro({ id, headline, children, media }: PageIntroProps) {
  return (
    <section className="bg-white py-14 lg:py-24" aria-labelledby={id}>
      <Container>
        <RevealOnLoad>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1
                id={id}
                className="font-display text-[clamp(2.75rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-navy text-balance"
              >
                {headline}
              </h1>
              <div className="mt-7 max-w-[34rem] space-y-5 type-body text-muted">{children}</div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-surface">{media}</div>
          </div>
        </RevealOnLoad>
      </Container>
    </section>
  )
}
