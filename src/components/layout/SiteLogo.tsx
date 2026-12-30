import { Link } from 'react-router-dom'
import devmirLogo from '@/assets/images/devmir-logo.png'
import lightLogo from '@/assets/images/devmir-logo-light.png'
import { site } from '@/content/site'

interface SiteLogoProps {
  onClick?: () => void
  /** Light version, for dark backgrounds. */
  white?: boolean
  className?: string
}

export function SiteLogo({ onClick, white = false, className = '' }: SiteLogoProps) {
  const image = (
    <img
      src={white ? lightLogo : devmirLogo}
      alt={site.shortName}
      className="h-9 w-auto object-contain sm:h-10"
      width={755}
      height={331}
    />
  )

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`inline-flex shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${className}`}
      aria-label={`${site.shortName} home`}
    >
      {image}
    </Link>
  )
}
