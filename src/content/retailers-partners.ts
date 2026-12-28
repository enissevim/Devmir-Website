import wallImage from '@/assets/images/sierra-socks-wall.jpg'
import storeImage from '@/assets/images/sierra-socks-store.jpg'
import tableclothImage from '@/assets/images/wear-sierra-tablecloth.jpg'
import { site } from '@/content/site'

export const retailersMeta = {
  title: 'U.S. Retailers & Partners | Reliable Supply | Devmir',
  description:
    'Devmir works with U.S. retailers, e-commerce marketplaces, wholesalers, and private-label customers, combining international sourcing with hands-on U.S. retail experience.',
  path: '/u-s-retailers-partners/',
  image: `${site.url}/og-retailers.jpg`,
  imageAlt: 'U.S. retailer and partner supply support from Devmir',
}

export const retailersContent = {
  hero: {
    headline: 'Reliable supply, backed by 20\u00a0years in U.S. retail.',
    paragraph:
      'We work with U.S. retailers, e-commerce marketplaces, wholesalers, and private-label customers, combining international sourcing relationships with hands-on U.S. retail and marketplace experience.',
    primaryCta: { label: "Let's talk", href: '/contact/' },
    secondaryCta: { label: 'What we offer', href: '#what-we-offer' },
    photos: {
      left: {
        src: wallImage,
        alt: 'A wall of Sierra Socks in dozens of colors and patterns',
        position: 'object-[74%_50%]',
      },
      main: {
        src: tableclothImage,
        alt: 'A lemon print tablecloth on a dining table',
      },
      right: {
        src: storeImage,
        alt: 'A Sierra Socks display inside a retail store',
        position: 'object-top',
      },
    },
  },

  whatWeOffer: {
    headline: 'Sourcing, retail support, and U.S. operations',
    intro:
      'Support structured around your business, from a single product program to a broader supply partnership.',
    items: [
      {
        title: 'Product sourcing and development',
        text: 'Established international manufacturing across apparel, textiles, accessories, and other consumer product categories, including private-label programs.',
      },
      {
        title: 'Retail and marketplace programs',
        text: 'Product setup, inventory planning, and ongoing coordination for retail and marketplace programs.',
      },
      {
        title: 'U.S. fulfillment and operations',
        text: 'U.S.-based warehousing, order fulfillment, shipping, and customer service that keep programs running efficiently.',
      },
    ],
  },

  whyDevmir: {
    headline: 'We understand both sides of the supply relationship.',
    lead: "We know what manufacturers can deliver and what U.S. customers require, because we've spent more than two decades working with both.",
    items: [
      {
        title: 'Reliable sourcing network',
        text: 'Established manufacturing relationships built for quality, consistency, competitive pricing, and dependable supply.',
      },
      {
        title: 'One U.S.-based partner',
        text: 'Sourcing, product development, inventory, warehousing, and fulfillment coordinated through one experienced team.',
      },
      {
        title: 'Flexible support',
        text: 'Product sourcing, private-label development, fulfillment, or a broader supply solution, structured around what your business needs.',
      },
    ],
  },

  activeInMarket: {
    headline: 'An operating company with current U.S. experience',
    paragraph:
      'We sell through major national retailers, leading online marketplaces, wholesale customers, and private-label programs, which gives us practical knowledge of retailer requirements, marketplace operations, inventory, fulfillment, and customer service.',
  },

  cta: {
    headline: 'Looking for a partner who knows both sides?',
    line: "Whether you need reliable products, private-label opportunities, sourcing support, or a broader supply partnership, we'd welcome the conversation.",
  },
} as const
