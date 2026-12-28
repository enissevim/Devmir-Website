export const site = {
  name: 'Devmir Legwear Inc.',
  shortName: 'Devmir',
  url: 'https://devmir.com',
  tagline: 'The company behind Sierra Socks and Wear Sierra.',
  positioning: 'The company behind Sierra Socks and Wear Sierra.',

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
    { label: 'Our Brands', href: '/#our-brands' },
    { label: 'What We Do', href: '/what-we-do/' },
    { label: 'About', href: '/about/' },
  ],

  footer: {
    nav: [
      { label: 'Our Brands', href: '/#our-brands' },
      { label: 'What We Do', href: '/what-we-do/' },
      { label: 'About', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
    ],
    brands: [
      { label: 'Sierra Socks', href: 'https://www.sierrasocks.com/' },
      { label: 'Wear Sierra', href: 'https://www.wearsierra.com/' },
    ],
    copyright: '© 2026 Devmir Legwear Inc. All Rights Reserved.',
  },
} as const

export type SiteConfig = typeof site
