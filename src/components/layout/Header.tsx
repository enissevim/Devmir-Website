import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site } from '@/content/site'
import { Btn } from '@/components/ui/Btn'
import { pathsMatch } from '@/lib/paths'
import { MobileMenu } from './MobileMenu'
import { SiteLogo } from './SiteLogo'

const navLinkClass = (active: boolean) =>
  `border-b-2 py-1.5 transition-colors ${
    active ? 'border-gold text-gold-dark' : 'border-transparent hover:text-gold-dark'
  }`

type MenuGroup = Extract<(typeof site.nav)[number], { id: string }>

function NavGroup({ group, open, setGroup }: {
  group: MenuGroup
  open: boolean
  setGroup: (id: string | null) => void
}) {
  const { pathname, search, hash } = useLocation()
  const current = pathname + search + hash
  const active = group.links.some((item) => pathsMatch(item.href, current)) ||
    (group.id === 'capabilities' && pathsMatch(pathname, '/capabilities/') && hash !== '#private-label')
  const menuId = group.id + '-menu'
  const rootRef = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const setOpen = (next: boolean) => setGroup(next ? group.id : null)

  return (
    <li
      data-nav-group={group.id}
      ref={rootRef}
      className="relative"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => {
        if (open && !rootRef.current?.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`${navLinkClass(active)} inline-flex cursor-pointer items-center gap-1.5 font-bold`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(event) => {
          if (event.detail === 0 || !open || !window.matchMedia('(hover: hover)').matches) setOpen(!open)
        }}
      >
        {group.label}
        <svg width="10" height="7" viewBox="0 0 10 7" fill="none" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <div id={menuId} hidden={!open} className="absolute -left-5 top-full pt-3">
        <ul className="min-w-48 border border-border bg-white px-5 py-3 shadow-[0_14px_30px_#12251a22]">
          {group.links.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className="block py-2 hover:text-gold-dark"
                aria-current={pathsMatch(item.href, current) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const [group, setGroup] = useState<string | null>(null)
  useEffect(() => {
    setGroup(null)
  }, [location])
  useEffect(() => {
    if (!group) return
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('[data-nav-group]')) setGroup(null)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [group])
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const pathname = location.pathname

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-[#e9e7e1] bg-white"
      >
        <div className="wrap flex h-[84px] items-center justify-between gap-4 xl:gap-8">
          <SiteLogo />

          <nav className="hidden lg:block" aria-label="Main navigation">
            <ul className="flex items-center gap-3 whitespace-nowrap text-[0.86rem] font-bold xl:gap-6 xl:text-[0.9rem]">
              {site.nav.map((item) => {
                if ('links' in item) {
                  return <NavGroup key={item.id} group={item} open={group === item.id} setGroup={setGroup} />
                }
                const active = pathsMatch(item.href, pathname)
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={navLinkClass(active)}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
              <li>
                <Btn href={site.contactLink.href} className="!min-h-[42px] !px-4 !py-2.5 !text-[0.9rem]">
                  {site.contactLink.label}
                </Btn>
              </li>
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-navy lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-navy transition-[top,rotate,opacity] duration-200 ${
                  menuOpen ? 'top-[7px] rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-navy transition-[top,rotate,opacity] duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-navy transition-[top,rotate,opacity] duration-200 ${
                  menuOpen ? 'top-[7px] -rotate-45' : 'top-[14px]'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        pathname={pathname}
      />
    </>
  )
}
