import { Container } from '@/components/ui/Container'
import { whereWeSell } from '@/content/shared'

export function RetailerStrip({ caption = false }: { caption?: boolean }) {
  return (
    <div className="bg-white py-8 lg:py-10">
      <Container className="flex flex-col gap-x-10 gap-y-4 lg:flex-row lg:items-baseline lg:justify-between">
        <p className="text-base text-muted">{whereWeSell.stripLabel}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 lg:gap-x-12">
          {whereWeSell.retailers.map((retailer) => (
            <li key={retailer} className="font-display text-lg font-semibold text-navy lg:text-xl">
              {retailer}
            </li>
          ))}
        </ul>
      </Container>
      {caption && (
        <Container>
          <p className="mt-6 text-base text-muted">{whereWeSell.caption}</p>
        </Container>
      )}
    </div>
  )
}
