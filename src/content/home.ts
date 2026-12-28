import wallImage from '@/assets/images/sierra-socks-wall.jpg'
import warehouseImage from '@/assets/images/warehouse.jpg'
import sierraSocksLogo from '@/assets/images/sierra-socks-logo.png'
import wearSierraLogo from '@/assets/images/wear-sierra-logo.png'
import tradeShowImage from '@/assets/images/trade-show-meeting.jpg'
import tableclothImage from '@/assets/images/wear-sierra-tablecloth.jpg'
import dotsImage from '@/assets/images/sierra-socks-dots.jpg'
import buildingImage from '@/assets/images/devmir-building.jpg'
import { site } from '@/content/site'

export const homeMeta = {
  title: 'Devmir | Built on Relationships Across Manufacturing and U.S. Retail',
  description:
    'Devmir Legwear Inc. works across manufacturing, sourcing, U.S. retail, e-commerce, and fulfillment from Pittsboro, North Carolina. Brands include Sierra Socks and Wear Sierra.',
  path: '/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const homeContent = {
  hero: {
    headline: 'From global manufacturing to the U.S. marketplace.',
    paragraph:
      "Built on relationships since 2002. We work across the whole product journey, from manufacturing and sourcing to retail, e-commerce, and fulfillment, for our own brands and for companies entering the U.S. market.",
    primaryCta: { label: "I'm a manufacturer or brand", href: '/u-s-market-entry/' },
    secondaryCta: { label: "I'm a retailer or buyer", href: '/u-s-retailers-partners/' },
    photos: {
      left: {
        src: wallImage,
        alt: 'A wall of Sierra Socks in dozens of colors and patterns',
        position: 'object-[74%_50%]',
      },
      main: { src: warehouseImage, alt: 'Shelves of boxed products in the Devmir warehouse' },
      right: {
        src: buildingImage,
        alt: 'The Devmir building in Pittsboro, North Carolina',
        position: 'object-[72%_50%]',
      },
    },
  },

  bothSides: {
    headline: 'We know both sides of the product.',
    intro: "From the factory floor to the store shelf, we've done the work ourselves.",
    sides: [
      {
        title: 'Making',
        text: 'From idea to finished product',
        items: [
          'Product development',
          'Sourcing',
          'Manufacturing and production',
          'International partnerships',
        ],
      },
      {
        title: 'Selling',
        text: 'From warehouse to customer',
        items: ['Wholesale', 'U.S. retail', 'E-commerce and marketplaces', 'Fulfillment'],
      },
    ],
    closing:
      'More than 20 years on both sides means we know where products get stuck, and how to keep them moving.',
    cta: { label: 'See all our capabilities', href: '/capabilities/' },
  },

  marketEntry: {
    headline: 'Making a product is one challenge. Entering the U.S. market is another.',
    text: "We built brands, sold through retail and marketplaces, and learned what it takes day to day. Now we help established international manufacturers and brands find their place in the U.S.",
    steps: [
      {
        title: 'Strategy',
        text: 'Market assessment, positioning, pricing, and a practical plan for entry.',
      },
      {
        title: 'Channels',
        text: 'Retailers, marketplaces, distributors, wholesalers, and private-label customers.',
      },
      {
        title: 'Operations',
        text: 'U.S.-based warehousing, inventory, fulfillment, shipping, and customer service.',
      },
      {
        title: 'Growth',
        text: 'Marketplace management, retail coordination, and inventory planning as you grow.',
      },
    ],
    cta: { label: 'See U.S. market entry', href: '/u-s-market-entry/' },
  },

  whoWeWorkWith: {
    headline: "We've built, sold, and shipped products.",
    text: 'Today, we work with domestic and international manufacturers, retailers, wholesale customers, and e-commerce businesses, helping bring products and ideas into the U.S. market.',
    items: [
      {
        title: 'Manufacturers',
        text: 'A U.S. team to find customers, meet buyer requirements, and handle the work on the ground.',
      },
      {
        title: 'Brands',
        text: "Building, positioning, and selling in the U.S. is work we've done ourselves.",
      },
      {
        title: 'Retailers and buyers',
        text: 'Buyer relationships, retail operations, and what it takes to get on shelf.',
      },
      {
        title: 'Wholesale customers',
        text: 'Distribution, wholesale relationships, and getting product to market at scale.',
      },
    ],
  },

  retailers: {
    headline: 'Reliable supply for U.S. retailers and buyers',
    text: 'We combine international sourcing relationships with hands-on U.S. retail and marketplace experience, from a single product program to a broader supply partnership.',
    items: [
      'Product sourcing and development',
      'Private-label programs',
      'Retail and marketplace programs',
      'U.S. warehousing and fulfillment',
    ],
    image: tradeShowImage,
    imageAlt: 'People meeting around a table at our trade show booth, with socks on the walls',
    cta: { label: 'See retailers and partners', href: '/u-s-retailers-partners/' },
  },

  ourBrands: {
    headline: 'Our brands',
    brands: [
      {
        name: 'Sierra Socks',
        text: 'Everyday, performance, and compression socks for men, women, and kids. This is where we began.',
        logo: sierraSocksLogo,
        logoHeight: 135,
        image: dotsImage,
        href: 'https://www.sierrasocks.com/',
        channels: 'Wholesale, private label, school uniforms, and direct to customers',
        page: { label: 'About Sierra Socks', href: '/sierra-socks/' },
        cta: 'Visit the store',
      },
      {
        name: 'Wear Sierra',
        text: 'Our online marketplace for clothing, accessories, and home goods, with more than 20 brands, including our own.',
        logo: wearSierraLogo,
        logoHeight: 122,
        image: tableclothImage,
        href: 'https://www.wearsierra.com/',
        channels: 'E-commerce, marketplace, and product development',
        page: { label: 'About Wear Sierra', href: '/wear-sierra/' },
        cta: 'Visit the store',
      },
    ],
  },

  ourStory: {
    headline: 'Our story',
    paragraphs: [
      'Devmir was founded in Pittsboro, North Carolina, in 2002, working with legwear and wholesale buyers who cared about quality and consistency. Socks led us into manufacturing, our own brands, retail shelves, and online orders, all within the same company.',
    ],
    quote:
      "We didn't learn the market from the outside. We learned it by doing the work, one product and one order at a time.",
    video: {
      // Starts just after the title card
      src: '/media/wear-sierra-about-us.mp4#t=2.8',
      poster: '/media/wear-sierra-about-us-poster.jpg',
    },
    cta: { label: 'More about us', href: '/about/' },
  },
} as const
