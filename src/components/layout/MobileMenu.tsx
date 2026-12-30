import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '@/content/site'
import { Btn } from '@/components/ui/Btn'
import { normalizeInternalPath, pathsMatch } from '@/lib/paths'
import { SiteLogo } from './SiteLogo'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  pathname: string
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null)
  useEffect(() => {
    if (!open) setExpanded(null)
  }, [open])
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open && panelRef.current) {
      const firstLink = panelRef.current.querySelector('a, button') as HTMLElement | null
      firstLink?.focus()
    }
  }, [open])

  return (
    <div
      id="mobile-menu"
      className="mobile-menu fixed inset-0 z-[60] lg:hidden"
      data-open={open}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="mobile-menu-backdrop absolute inset-0 bg-navy/30"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="mobile-menu-panel absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-white pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <SiteLogo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-6 py-8" aria-label="Mobile navigation">
          {site.nav.map((item) => {
            if ('links' in item) {
              const visible = expanded === item.id
              return (
                <div key={item.id} className="border-b border-border">
                  <button type="button" aria-expanded={visible} aria-controls={'mobile-' + item.id}
                    className="flex w-full items-center justify-between px-1 py-3.5 font-display text-2xl text-accent"
                    onClick={() => setExpanded(visible ? null : item.id)}>
                    {item.label}<span aria-hidden="true">{visible ? '−' : '+'}</span>
                  </button>
                  {visible && (
                    <div id={'mobile-' + item.id} className="pb-2 pl-4">
                      {item.links.map((link) => (
                        <Link key={link.href} to={link.href} onClick={onClose}
                          className="block py-3 text-accent">{link.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }
            const active = pathsMatch(item.href, pathname)

            return (
              <Link
                key={item.href}
                to={normalizeInternalPath(item.href)}
                onClick={onClose}
                className={`border-b border-border px-1 py-3.5 font-display text-2xl transition-colors ${
                  active ? 'text-gold-dark' : 'text-accent'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-border px-6 py-6" onClick={onClose}>
          <Btn href={site.contactLink.href} className="w-full">
            {site.contactLink.label}
          </Btn>
        </div>
      </div>
    </div>
  )
}
