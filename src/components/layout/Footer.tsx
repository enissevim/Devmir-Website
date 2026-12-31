import { AnkaraOffice } from '@/components/AnkaraOffice'
import { SmartLink } from '@/components/ui/Btn'
import { site } from '@/content/site'
import { SiteLogo } from './SiteLogo'

function LinkList({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <SmartLink href={link.href}>{link.label}</SmartLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { contact, footer } = site

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footergrid">
          <div>
            <SiteLogo white />
            <p className="mt-5 max-w-[310px] text-[0.95rem] leading-relaxed">{footer.text}</p>
          </div>
          <LinkList title="Explore Devmir" links={footer.explore} />
          <LinkList title="Our brands" links={footer.brands} />
          <div>
            <h2>Contact Devmir</h2>
            <ul>
              <li>
                <SmartLink href="/contact/">Business inquiries</SmartLink>
              </li>
              <li>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </li>
              <li>
                <a href={contact.emailHref}>{contact.email}</a>
              </li>
            </ul>
            <address className="mt-3 text-[0.95rem] leading-relaxed not-italic">
              {contact.address.street}
              <br />
              {contact.address.city}, {contact.address.state} {contact.address.zip}
            </address>
            <AnkaraOffice footer />
          </div>
        </div>

        <div className="legal">
          <span>
            © {new Date().getFullYear()} {contact.company} All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  )
}
