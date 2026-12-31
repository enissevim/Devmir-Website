import { site } from '@/content/site'

export function AnkaraOffice({ footer = false }) {
  return (
    <address className={footer ? 'mt-3 text-[0.95rem] leading-relaxed not-italic' : 'cream p-7 not-italic'} style={{ marginTop: footer ? 16 : 12 }}>
      {footer ? <strong>Türkiye Office</strong> : <h3>Türkiye Office</h3>}
      <div style={{ marginTop: 6 }}>Güvenevler Mah. Cihan Caddesi No: 34/2<br />Çankaya, Ankara, Türkiye</div>
      <a href="tel:+905322764600" className={footer ? '' : 'inline-block py-1 text-accent underline'}>+90 532 276 46 00</a>
      <div>
        <a href={site.contact.emailHref} className={footer ? '' : 'inline-block py-1 text-accent underline'}>
          {site.contact.email}
        </a>
      </div>
    </address>
  )
}
