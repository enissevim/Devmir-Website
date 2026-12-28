import beachSet from '@/assets/images/wear-sierra-beach-set.jpg'
import bedding from '@/assets/images/wear-sierra-bedding.jpg'
import towels from '@/assets/images/wear-sierra-towels.jpg'
import { site } from '@/content/site'

export const wearSierraMeta = {
  title: 'Wear Sierra | E-Commerce, Retail, and Consumer Brands | Devmir',
  description:
    'Wear Sierra is the online marketplace run by Devmir, with apparel, accessories, footwear, legwear, and home textiles from our own lines and selected brands.',
  path: '/wear-sierra/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const wearSierraContent = {
  hero: {
    headline: 'Wear Sierra: our marketplace for the whole family.',
    paragraph:
      'Apparel, accessories, footwear, legwear, and home textiles in one online store. We sell our own products as part of a selection of more than 20 brands, and we run every part of it ourselves.',
    primaryCta: { label: 'Sell with us', href: '/contact/' },
    secondaryCta: { label: 'Visit the store', href: 'https://www.wearsierra.com/' },
    photos: {
      left: { src: towels, alt: 'Striped cotton kitchen towels hanging on a rail' },
      main: { src: bedding, alt: 'A bed made up with a white cotton comforter', position: 'object-[50%_65%]' },
      right: { src: beachSet, alt: 'A straw tote bag with a matching sun visor and scarf' },
    },
  },

  process: {
    headline: 'We manage the whole process',
    text: 'Wear Sierra shows what we can do with a product after it leaves the factory.',
    steps: [
      {
        title: 'Select',
        text: 'Our own product development, plus products from selected brands and suppliers.',
      },
      {
        title: 'Present',
        text: 'Catalog, product photography, descriptions, and search optimization.',
      },
      {
        title: 'Sell',
        text: 'Our Shopify store, retail and marketplace listings, merchandising, and digital marketing.',
      },
      {
        title: 'Deliver',
        text: 'Inventory, warehousing, fulfillment, and customer service from North Carolina.',
      },
    ],
  },

  brands: {
    headline: 'More than 20 brands in one place',
    text: 'We carry our own lines and give independent brands a way to reach U.S. shoppers without building a store, warehouse, or team here first.',
    items: [
      'Marezze',
      'Batamex',
      'Lusso Beni',
      'Echmeck',
      'Dore',
      'KRM Home',
      'Odelon',
      'William & Harry',
      'Modafabrik',
      'Shop2BCool',
      'D2 Home',
      'En-Soi',
      'Anyco',
      'Fir Design',
      'Ozidesign',
      'Penti',
      'Kurt River',
      'Ozzy Mini Kids',
    ],
    note: 'Along with Sierra Socks, Wear Sierra, and others.',
    cta: { label: 'Bring your brand to the U.S.', href: '/u-s-market-entry/' },
  },

  cta: {
    headline: 'Want your brand on Wear Sierra?',
    line: "Tell us what you make. We'll tell you honestly whether it's a good fit.",
  },
} as const
