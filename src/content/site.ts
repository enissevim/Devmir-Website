export const site = {
  name: 'Devmir Legwear Inc.',
  shortName: 'Devmir',
  url: 'https://devmir.com',
  tagline: 'From manufacturing to the customer.',
  positioning: 'From manufacturing to the customer.',

  contact: {
    company: 'Devmir Legwear Inc.',
    address: {
      street: '136 Fayetteville Street',
      city: 'Pittsboro',
      state: 'NC',
      zip: '27312',
      country: 'United States',
    },
    phone: '919-545-5500',
    phoneHref: 'tel:+19195455500',
    email: 'veli@devmir.com',
    emailHref: 'mailto:veli@devmir.com',
  },

  nav: [
    { label: 'About', href: '/about/' },
    { label: 'Capabilities', href: '/capabilities/' },
    { label: 'Global Operations', href: '/global-operations/' },
    { label: 'U.S. Market Entry', href: '/u-s-market-entry/' },
    { label: 'Marketplaces', href: '/marketplaces/' },
  ],

  brandNav: [
    { label: 'Sierra Socks', href: '/sierra-socks/' },
    { label: 'Wear Sierra', href: '/wear-sierra/' },
  ],

  contactLink: { label: 'Partner With Us', href: '/contact/' },

  footer: {
    text: 'Connecting global textile manufacturing with the U.S. retail and e-commerce market since 2002.',
    explore: [
      { label: 'About us', href: '/about/' },
      { label: 'Our capabilities', href: '/capabilities/' },
      { label: 'Global operations', href: '/global-operations/' },
      { label: 'U.S. market entry', href: '/u-s-market-entry/' },
      { label: 'Retailers and partners', href: '/u-s-retailers-partners/' },
      { label: 'Marketplaces', href: '/marketplaces/' },
    ],
    brands: [
      { label: 'Sierra Socks', href: '/sierra-socks/' },
      { label: 'Wear Sierra', href: '/wear-sierra/' },
      { label: 'Shop Sierra Socks', href: 'https://www.sierrasocks.com/' },
      { label: 'Shop Wear Sierra', href: 'https://www.wearsierra.com/' },
    ],
    imageNote:
      'The knitting mill and fabric sample pictures are illustrations and do not show Devmir facilities.',
  },
} as const

export type SiteConfig = typeof site
