import type { ReactNode } from 'react'
import { SectionHeader } from '@/components/ui/SectionHeader'

interface SplitListProps {
  id: string
  title: string
  text: string
  light?: boolean
  action?: ReactNode
  children: ReactNode
}

/** Heading and explanation on the left, details on the right. */
export function SplitList({ id, title, text, light = false, action, children }: SplitListProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <SectionHeader id={id} title={title} light={light} />
        <p className={`mt-5 type-body ${light ? 'text-on-deep' : 'text-muted'}`}>{text}</p>
        {action && <div className="mt-8">{action}</div>}
      </div>
      <div>{children}</div>
    </div>
  )
}
