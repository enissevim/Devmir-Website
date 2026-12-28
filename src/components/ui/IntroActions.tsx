import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

interface Action {
  label: string
  href: string
}

export function IntroActions({ primary, secondary }: { primary: Action; secondary: Action }) {
  const className =
    'py-2.5 text-base font-medium text-white underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
      <Button as="a" href={primary.href} variant="light">
        {primary.label}
      </Button>
      {/^(#|https:)/.test(secondary.href) ? (
        <a
          href={secondary.href}
          className={className}
          {...(secondary.href.startsWith('https:') && {
            target: '_blank',
            rel: 'noopener noreferrer',
          })}
        >
          {secondary.label}
        </a>
      ) : (
        <Link to={secondary.href} className={className}>
          {secondary.label}
        </Link>
      )}
    </div>
  )
}
