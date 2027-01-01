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
          <div className="office-panel">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',flexWrap:'wrap'}}>
              <h2>Contact Devmir</h2>
              <SmartLink href="/contact/">Business inquiries</SmartLink>
            </div>
              <div className="cream" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 1, background: '#dcd8cd' }}>
                <address className="cream not-italic" style={{ padding: '20px 14px', fontSize: 15, lineHeight: 1.55, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: 22 }}>U.S. Office</h3>
                  <div style={{ margin: '10px 0 12px', flex: 1 }}>
                    {contact.company}<br />
                    {contact.address.street}<br />
                    {contact.address.city}, {contact.address.state} {contact.address.zip}<br />
                    {contact.address.country}
                  </div>
                  <a href={contact.phoneHref} className="text-accent underline">{contact.phone}</a>
                  <a href={contact.emailHref} className="text-accent underline">{contact.email}</a>
                </address>
                <AnkaraOffice paired />
              </div>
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
