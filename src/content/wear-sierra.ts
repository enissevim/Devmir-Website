import displayImage from '@/assets/images/showroom-display.jpg'
import { site } from '@/content/site'

export const wearSierraMeta = {
  title: 'Wear Sierra | E-Commerce, Retail, and Consumer Brands | Devmir',
  description:
    'Wear Sierra is the online marketplace run by Devmir, with apparel, accessories, footwear, legwear, and home textiles from our own lines and more than 20 brands.',
  path: '/wear-sierra/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const wearSierraContent = {
  hero: {
    eyebrow: 'Our brands / Wear Sierra',
    title: 'A curated marketplace for style, comfort, and home.',
    text: 'Wear Sierra brings together our own product expertise, more than 20 brands, and modern multi-channel e-commerce operations.',
  },
  retail: {
    eyebrow: 'Consumer retail',
    title: 'Made for the way customers shop today.',
    paragraphs: [
      "Wear Sierra is Devmir's consumer-facing e-commerce brand, spanning apparel, footwear, legwear, accessories, home and bath, and lifestyle collections.",
      'We bring decades of textile experience to product selection, merchandising, catalog development, digital retail, and customer fulfillment. Our model creates opportunities for brands and manufacturers to reach U.S. shoppers.',
    ],
    photo: { src: displayImage, alt: 'Apparel, table linens, and aprons displayed in the Devmir showroom' },
  },
  network: { eyebrow: 'Our platform network', title: 'Reach customers where they shop.' },
  brands: {
    eyebrow: 'Our brand partners',
    title: 'More than 20 brands in one place.',
    text: 'We carry our own lines and give independent brands a way to reach U.S. shoppers without building a store, warehouse, or team here first.',
    names: [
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
  },
  support: {
    eyebrow: 'Brand partnerships',
    title: 'Support beyond the product listing.',
    items: [
      { title: 'Curated assortment', text: 'Product selection and category positioning for a U.S. customer audience.' },
      { title: 'Digital merchandising', text: 'Product presentation, catalog development, listings, and search visibility.' },
      { title: 'Local operations', text: 'Domestic inventory, fulfillment, and customer support capabilities.' },
      { title: 'Flexible partnership models', text: 'Vendor, authorized reseller, distribution, or direct wholesale arrangements, as appropriate.' },
    ],
  },
  cta: {
    title: "Let's explore a partnership.",
    text: 'Tell us about your brand, product categories, and U.S. market goals.',
    label: 'Discuss a Partnership',
    href: '/contact/?topic=brand-partnership',
  },
} as const
