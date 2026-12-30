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
    email: 'info@devmir.com',
    emailHref: 'mailto:info@devmir.com',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    {
      label: 'Capabilities',
      id: 'capabilities',
      links: [
        { label: 'Product Development', href: '/capabilities/#product-development' },
        { label: 'Manufacturing & Sourcing', href: '/capabilities/#manufacturing-sourcing' },
        { label: 'Quality Control', href: '/capabilities/#quality-control' },
        { label: 'Warehousing & Fulfillment', href: '/capabilities/#fulfillment' },
        { label: 'E-Commerce Management', href: '/capabilities/#ecommerce' },
      ],
    },
    { label: 'Global Operations', href: '/global-operations/' },
    {
      label: 'Partnerships',
      id: 'partnerships',
      links: [
        { label: 'International Manufacturers', href: '/u-s-market-entry/#manufacturers' },
        { label: 'U.S. Market Entry', href: '/u-s-market-entry/' },
        { label: 'Retail & Wholesale', href: '/u-s-retailers-partners/' },
        { label: 'Private Label', href: '/capabilities/#private-label' },
        { label: 'Become a Brand Partner', href: '/contact/?topic=brand-partnership' },
      ],
    },
    {
      label: 'Our Brands',
      id: 'brands',
      links: [
        { label: 'Sierra Socks', href: '/sierra-socks/' },
        { label: 'Wear Sierra', href: '/wear-sierra/' },
      ],
    },
    { label: 'Marketplaces', href: '/marketplaces/' },
  ],

  contactLink: { label: 'Contact Us', href: '/contact/' },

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
  },
} as const

export type SiteConfig = typeof site
