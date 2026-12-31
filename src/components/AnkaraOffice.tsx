import { site } from '@/content/site'

export function AnkaraOffice({ footer = false, paired = false }) {
  return (
    <address className={footer ? 'mt-3 text-[0.95rem] leading-relaxed not-italic' : 'cream p-7 not-italic'} style={paired ? { padding: "20px 14px", marginTop: 0, fontSize: 15, lineHeight: 1.55, display: "flex", flexDirection: "column" } : { marginTop: footer ? 16 : 12 }}>
      {footer ? <strong>Türkiye Office</strong> : <h3 style={paired ? { fontSize: 22 } : undefined}>Türkiye Office</h3>}
      <div style={paired ? { margin: "10px 0 12px", flex: 1 } : { marginTop: 6 }}>Güvenevler Mah.{paired ? <br /> : " "}Cihan Caddesi No: 34/2<br />Çankaya, Ankara{paired ? <br /> : ", "}Türkiye</div>
      <a href="tel:+905322764600" className={footer ? '' : paired ? 'text-accent underline' : 'inline-block py-1 text-accent underline'}>+90 532 276 46 00</a>
      <div>
        <a href={site.contact.emailHref} className={footer ? '' : paired ? 'text-accent underline' : 'inline-block py-1 text-accent underline'}>
          {site.contact.email}
        </a>
      </div>
    </address>
  )
}
