import textilesImage from '@/assets/images/showroom-textiles.jpg'
import warehouseImage from '@/assets/images/warehouse-textiles.jpg'
import { site } from '@/content/site'

export const operationsMeta = {
  title: 'Global Operations | Türkiye to North Carolina | Devmir',
  description:
    'Long-standing manufacturing relationships, particularly in Türkiye, and U.S. warehousing, distribution, and fulfillment from Pittsboro, North Carolina.',
  path: '/global-operations/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const operationsContent = {
  hero: {
    eyebrow: 'Global operations',
    title: 'Global production. Local execution.',
    text: 'Our international manufacturing experience and established U.S. operations help bridge the gap between suppliers and American customers.',
  },
  sourcing: {
    eyebrow: 'Global sourcing',
    title: 'Relationships built over decades.',
    paragraphs: [
      'Our long-standing manufacturing and supplier relationships, particularly in Türkiye, give us practical experience in textile development, production coordination, and international trade.',
    ],
    ticks: [
      'Manufacturer and supplier selection',
      'Product specifications and development',
      'Factory-level inspection coordination',
      'Export readiness and international logistics',
    ],
    photo: { src: textilesImage, alt: 'Woven scarves and folded textiles in the Devmir showroom' },
  },
  us: {
    eyebrow: 'U.S. infrastructure',
    title: 'Based in Pittsboro, North Carolina.',
    paragraphs: [
      'Our U.S. operation supports inventory, wholesale and retail distribution, order processing, product preparation, and customer fulfillment.',
    ],
    ticks: [
      'Warehousing and inventory management',
      'Retail packaging and product preparation',
      'Domestic shipping and order fulfillment',
      'Customer service and returns coordination',
    ],
    photo: {
      src: warehouseImage,
      alt: 'Folded textiles and boxed stock in the Devmir warehouse',
      position: '30% 50%',
    },
  },
  entry: {
    eyebrow: 'Market entry',
    title: 'A practical path to the United States.',
    link: { label: 'See U.S. Market Entry', href: '/u-s-market-entry/' },
    items: [
      { title: 'Understand your products', text: 'Review category, production capacity, brand positioning, and target customer.' },
      { title: 'Build the right model', text: 'Evaluate wholesale, distribution, authorized resale, or marketplace participation.' },
      { title: 'Prepare for launch', text: 'Align supply, product information, U.S. inventory, and operational requirements.' },
      { title: 'Support growth', text: 'Manage day-to-day operational needs and evaluate further opportunities together.' },
    ],
  },
  cta: {
    title: 'Ready to explore the U.S. market?',
    text: 'Tell us about your products, company, and goals. We can discuss a model that makes sense for your business.',
    href: '/contact/?topic=market-entry',
  },
} as const
