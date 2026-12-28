import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { normalizeInternalPath } from '@/lib/paths'

interface SmartLinkProps {
  href: string
  className?: string
  children: ReactNode
  onClick?: () => void
}

/** Links inside the site stay in this tab. Links to our stores open in a new one. */
export function SmartLink({ href, className, children, onClick }: SmartLinkProps) {
  if (href.startsWith('http')) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <Link to={normalizeInternalPath(href)} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export function Btn({
  variant = '',
  className = '',
  ...props
}: SmartLinkProps & { variant?: '' | 'gold' | 'outline' | 'light' }) {
  return <SmartLink {...props} className={`btn pressable ${variant} ${className}`} />
}
