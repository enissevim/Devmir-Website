import aerialImage from '@/assets/images/devmir-aerial.jpg'
import buildingImage from '@/assets/images/devmir-building.jpg'
import textilesImage from '@/assets/images/warehouse-textiles.jpg'
import { site } from '@/content/site'

export const marketEntryMeta = {
  title: "U.S. Market Entry | We've Done This Ourselves | Devmir",
  description:
    'Devmir helps established international manufacturers and brands enter and grow in the U.S. market with practical support, U.S.-based fulfillment, and more than 20 years of experience.',
  path: '/u-s-market-entry/',
  image: `${site.url}/og-market-entry.jpg`,
  imageAlt: 'U.S. market entry support for international manufacturers and brands',
}

export const marketEntryContent = {
  hero: {
    headline: "Entering the U.S. market? We've done this ourselves.",
    paragraph:
      'Before helping others enter the U.S. market, we built brands, sold through retail and marketplaces, and learned what it takes day to day. Now we help established international manufacturers and brands find their place in the U.S.',
    primaryCta: { label: "Let's talk", href: '/contact/' },
    secondaryCta: { label: 'How we help', href: '#how-we-help' },
    photos: {
      left: {
        src: aerialImage,
        alt: 'The Devmir offices and warehouse in Pittsboro, seen from above',
      },
      main: {
        src: textilesImage,
        alt: 'Folded textiles and boxed stock in the Devmir warehouse',
      },
      right: {
        src: buildingImage,
        alt: 'The Devmir building in Pittsboro, North Carolina',
        position: 'object-[72%_50%]',
      },
    },
  },

  howWeHelp: {
    headline: 'From first entry to ongoing growth',
    intro:
      'Support tailored to your business, from initial market entry through retail and e-commerce expansion. Start where you need to and grow step by step.',
    steps: [
      {
        title: 'Strategy',
        text: 'Market assessment, positioning, pricing, and a practical plan for entering the U.S. market.',
      },
      {
        title: 'Channels',
        text: 'Opportunities with U.S. retailers, marketplaces, distributors, wholesalers, and private-label customers, including product development that matches your manufacturing to U.S. buyer requirements.',
      },
      {
        title: 'Operations',
        text: 'U.S.-based warehousing, inventory, fulfillment, shipping, and customer service, plus the day-to-day coordination that keeps programs running.',
      },
      {
        title: 'Growth',
        text: 'Ongoing marketplace management, retail coordination, and inventory planning as your U.S. business grows.',
      },
    ],
  },

  whoItsFor: {
    headline: 'Built for established manufacturers and brands',
    intro:
      'For companies with proven products, production capabilities, and the capacity to support long-term growth in the United States.',
    items: [
      {
        title: 'Established manufacturers',
        text: 'Proven manufacturing capabilities, seeking U.S. customers, wholesale opportunities, or private-label programs.',
      },
      {
        title: 'Established consumer brands',
        text: 'International brands introducing or expanding products through U.S. retail, e-commerce, and wholesale.',
      },
      {
        title: 'Growth-oriented exporters',
        text: 'Ready to invest in inventory, compliance, logistics, and the long-term development of the U.S. market.',
      },
    ],
  },

  whyDevmir: {
    headline: "We don't just advise. We sell in the U.S. every day.",
    lead: 'Devmir actively sells through and manages U.S. retail and e-commerce channels, so our guidance comes from daily experience with marketplace requirements, retail operations, fulfillment, inventory, customer service, and compliance.',
    items: [
      {
        title: 'U.S.-based operations',
        text: 'Warehousing, inventory, fulfillment, shipping, and customer service, without building it all from the ground up.',
      },
      {
        title: 'Local market knowledge',
        text: 'U.S. customer expectations, retail requirements, logistics, pricing, and business practices.',
      },
      {
        title: 'One partner',
        text: 'Strategy, channels, and operations with one experienced U.S.-based team.',
      },
    ],
  },

  cta: {
    headline: "Let's talk about your U.S. market plans.",
    line: "Whether you're planning your first U.S. entry or expanding an existing presence, we'd welcome the conversation.",
  },
} as const
