import packagingImage from '@/assets/images/sock-packaging.jpg'
import { site } from '@/content/site'

export const capabilitiesMeta = {
  title: 'Our Capabilities | From Concept to Customer | Devmir',
  description:
    'Product development, sourcing in Türkiye, quality control, private label, importing, U.S. warehousing, fulfillment, and e-commerce management, connected under one company.',
  path: '/capabilities/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const capabilitiesContent = {
  hero: {
    eyebrow: 'Our capabilities',
    title: 'From concept to customer.',
    text: 'Our manufacturing, sourcing, retail, and logistics expertise supports the full life of a product, whether you need one capability or a broader partnership.',
  },
  core: { eyebrow: 'Core capabilities', title: 'Practical expertise, connected at every step.' },
  privateLabel: {
    eyebrow: 'Textile and private label',
    title: 'Built around your product requirements.',
    paragraphs: [
      'Our experience includes socks, hosiery, and textile products, with coordinated sourcing, specifications, and production. We understand that reliable delivery, consistency, and presentation matter as much as the product itself.',
    ],
    ticks: [
      'Materials, fit, and product specifications',
      'Custom packaging, UPC labels, and retail readiness',
      'RFID labeling when required',
      'Quality inspections and production coordination',
    ],
    photo: { src: packagingImage, alt: 'Packaged and labeled Sierra Socks on display' },
  },
  journey: {
    eyebrow: 'The product journey',
    title: 'How we bring products to market.',
    steps: [
      { title: 'Develop', text: 'Understand product needs, materials, and market positioning.' },
      { title: 'Make and source', text: 'Coordinate suppliers, production, and quality.' },
      { title: 'Prepare', text: 'Align packaging, labeling, and shipping requirements.' },
      { title: 'Import', text: 'Coordinate international transportation and U.S. inventory.' },
      { title: 'Merchandise', text: 'Build product content, retail programs, and marketplace listings.' },
      { title: 'Deliver', text: 'Fulfill orders, support customers, and grow the sales channel.' },
    ],
  },
} as const
