import warehouseImage from '@/assets/images/warehouse-textiles.jpg'
import { site } from '@/content/site'

export const whatWeDoMeta = {
  title: 'What We Do | Make, Sell, and Ship | Devmir Legwear',
  description:
    'Devmir makes, sells, and ships products in the U.S., and helps manufacturers, brands, and retailers do the same with sourcing, private label, sales channels, and fulfillment.',
  path: '/what-we-do/',
  image: `${site.url}/og-what-we-do.jpg`,
  imageAlt: 'What Devmir Legwear does: make, sell, and ship',
}

export const whatWeDoContent = {
  hero: {
    headline: 'We make, sell, and ship.',
    paragraph:
      'We do this work every day for our own brands. We can do it for yours, too.',
    image: warehouseImage,
    imageAlt: 'Folded textiles and boxed stock in the Devmir warehouse',
  },

  steps: {
    headline: 'How we work',
    items: [
      {
        title: 'Make',
        text: 'We develop products with manufacturers we have known for years, many of them in Turkey. That covers socks, apparel, textiles, accessories, and private label.',
      },
      {
        title: 'Sell',
        text: 'We sell through national retailers, online marketplaces, wholesale customers, and our own stores. We know what buyers ask for because we answer them every day.',
      },
      {
        title: 'Ship',
        text: 'We handle warehousing, inventory, packing, shipping, and customer service here in the U.S.',
      },
    ],
  },

  audiences: [
    {
      id: 'manufacturers',
      headline: 'For manufacturers and brands',
      intro:
        'Have a proven product and want to sell it in the U.S.? We help established companies get here and grow, one step at a time.',
      items: [
        { title: 'Plan', text: 'A practical look at your market, positioning, and pricing.' },
        {
          title: 'Find the right channels',
          text: 'Retailers, marketplaces, distributors, wholesale, and private label.',
        },
        {
          title: 'Run it from the U.S.',
          text: 'Warehousing, fulfillment, and customer service without building your own.',
        },
        {
          title: 'Keep growing',
          text: 'Ongoing marketplace management, retail coordination, and inventory planning.',
        },
      ],
    },
    {
      id: 'retailers',
      headline: 'For retailers and buyers',
      intro:
        'Need a supplier you can count on? We work with retailers, marketplaces, and wholesalers, from a single product to a full program.',
      items: [
        {
          title: 'Sourcing and development',
          text: 'Apparel, textiles, accessories, and more, made by manufacturers we trust.',
        },
        { title: 'Private label', text: 'Your brand on products developed to your needs.' },
        {
          title: 'Retail and marketplace programs',
          text: 'Product setup, inventory planning, and day-to-day coordination.',
        },
        { title: 'U.S. fulfillment', text: 'Storage, shipping, and service from our team.' },
      ],
    },
  ],
} as const
