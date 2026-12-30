import entranceImage from '@/assets/images/devmir-entrance.jpg'
import productionImage from '@/assets/images/alex-textile-hosiery.jpg'
import scarvesImage from '@/assets/images/showroom-scarves.jpg'
import { site } from '@/content/site'

export const homeMeta = {
  title: 'Devmir | From Manufacturing to Marketplace',
  description:
    'Devmir Legwear Inc. connects global textile manufacturing with U.S. wholesale, retail, and e-commerce. Based in Pittsboro, North Carolina, since 2002.',
  path: '/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const homeContent = {
  hero: {
    eyebrow: 'Established 2002 · Pittsboro, North Carolina',
    headline: 'From manufacturing to',
    headlineGold: 'marketplace.',
    text: 'More than 20 years of textile expertise, connecting global manufacturing with U.S. wholesale, retail, and e-commerce.',
    image: entranceImage,
  },

  stats: [
    { title: '20+ years', text: 'Textile industry expertise' },
    { title: 'Global network', text: 'Manufacturing and sourcing' },
    { title: 'U.S. operations', text: 'Warehousing and fulfillment' },
    { title: 'Multi-channel', text: 'Wholesale, retail, and e-commerce' },
  ],

  whoWeAre: {
    eyebrow: 'Who we are',
    title: 'We know both sides of the product.',
    paragraphs: [
      'We have spent more than two decades working with textiles, from manufacturing and international trade to retail and customer fulfillment. We understand the challenges of making a product as well as what it takes to sell it.',
      'That combination makes Devmir an experienced partner for businesses looking to bring quality products to the American marketplace.',
    ],
    photo: { src: productionImage, alt: 'A row of circular knitting machines at Alex Textile in Armenia', caption: 'Alex Textile hosiery production facility, Armenia' },
  },

  whatWeDo: {
    eyebrow: 'What we do',
    title: 'Expertise across the entire product journey.',
    text: 'From product development to delivery, our capabilities connect manufacturing expertise with practical U.S. market knowledge.',
    link: { label: 'All Capabilities', href: '/capabilities/' },
  },

  operations: {
    eyebrow: 'Our operations',
    title: 'Global reach. American market expertise.',
    paragraphs: [
      'With established international manufacturing relationships, particularly in Türkiye, and operations in Pittsboro, North Carolina, Devmir bridges the distance between production and the U.S. market.',
    ],
    ticks: [
      'Factory relationships and international sourcing',
      'U.S. warehousing, distribution, and fulfillment',
      'Retail and marketplace coordination',
    ],
    photo: { src: scarvesImage, alt: 'Scarves and packaged textiles on display in the Devmir showroom' },
  },

  marketEntry: {
    eyebrow: 'U.S. market entry',
    title: 'Making a product is one challenge. Entering the U.S. market is another.',
    text: 'We built brands, sold through retail and marketplaces, and learned what it takes day to day. Now we help established international manufacturers and brands find their place in the U.S.',
    steps: [
      { title: 'Strategy', text: 'Market assessment, positioning, pricing, and a practical plan for entry.' },
      { title: 'Channels', text: 'Retailers, marketplaces, distributors, wholesalers, and private-label customers.' },
      { title: 'Operations', text: 'U.S.-based warehousing, inventory, fulfillment, shipping, and customer service.' },
      { title: 'Growth', text: 'Marketplace management, retail coordination, and inventory planning as you grow.' },
    ],
  },

  marketplaces: {
    eyebrow: 'Marketplace experience',
    title: 'One business. Multiple sales channels.',
    text: 'Our brands reach shoppers through more than 10 channels, from our own stores to major U.S. retail platforms.',
    link: { label: 'Explore Marketplaces', href: '/marketplaces/' },
  },

  brands: {
    eyebrow: 'Our brands',
    title: 'Two brands, built on experience.',
    text: 'Sierra Socks and Wear Sierra show how we make, source, market, and sell products.',
  },

  partners: {
    eyebrow: 'Who we work with',
    title: 'A partner for every stage of growth.',
    items: [
      {
        title: 'Manufacturers',
        text: 'Explore new U.S. market opportunities with local retail, distribution, and fulfillment capabilities.',
        link: { label: 'See U.S. market entry', href: '/u-s-market-entry/' },
      },
      {
        title: 'Retailers and buyers',
        text: 'Find sourcing, private-label, and wholesale programs tailored to retail requirements.',
        link: { label: 'See retailers and partners', href: '/u-s-retailers-partners/' },
      },
      {
        title: 'Brands',
        text: 'Explore distribution, authorized resale, and multi-channel e-commerce partnership models.',
        link: { label: 'Discuss brand partnerships', href: '/contact/?topic=brand-partnership' },
      },
      {
        title: 'Customers',
        text: 'Discover Sierra Socks and Wear Sierra through our online stores.',
        link: { label: 'See our brands', href: '/#our-brands' },
      },
    ],
  },
} as const
