import storeImage from '@/assets/images/sierra-socks-store.jpg'
import wallImage from '@/assets/images/sierra-socks-wall.jpg'
import { site } from '@/content/site'

export const sierraSocksMeta = {
  title: 'Sierra Socks | Wholesale, Private Label, and Legwear | Devmir',
  description:
    'Sierra Socks is the legwear business of Devmir: wholesale, private label, school uniform socks and tights, and direct-to-consumer sales, backed by more than 25 years in legwear.',
  path: '/sierra-socks/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const sierraSocksContent = {
  hero: {
    eyebrow: 'Our brands / Sierra Socks',
    title: 'Decades of legwear expertise.',
    text: "Sierra Socks is Devmir's established legwear business, combining textile manufacturing knowledge with wholesale, private label, and consumer retail.",
  },
  foundation: {
    eyebrow: 'Our foundation',
    title: 'Quality, comfort, and dependable supply.',
    paragraphs: [
      'With more than 25 years in legwear, Sierra Socks offers socks and hosiery for men, women, and children across everyday, dress, athletic, work, outdoor, and specialty needs.',
      'Our manufacturing relationships and U.S. operations let us support both individual customers and business programs.',
    ],
    photo: {
      src: wallImage,
      alt: 'A wall of Sierra Socks in dozens of colors and patterns',
      position: '70% 50%',
    },
  },
  programs: {
    eyebrow: 'Our programs',
    title: 'Products for retailers, organizations, and consumers.',
    items: [
      { title: 'Everyday and specialty legwear', text: 'Crew, dress, athletic, work, outdoor, comfort, and specialty socks.' },
      { title: 'School uniform hosiery', text: 'School socks, knee-high styles, tights, and coordinated basics.' },
      { title: 'Wholesale programs', text: 'Product assortments and quantity-based purchasing for retailers and resellers.' },
      { title: 'Private label', text: 'Product development, manufacturing coordination, packaging, and retail labeling for customer programs.' },
    ],
  },
  range: {
    eyebrow: 'The range',
    title: 'Socks for work, school, sport, and home.',
    paragraphs: ["Men's, women's, and children's styles, sold in our own store and through retailers."],
    ticks: [
      'Dress and casual socks',
      'Athletic and performance socks',
      'Compression and diabetic socks',
      'School uniform socks and tights',
      'Baby and kids socks',
      'Hiking and outdoor socks',
    ],
    photo: { src: storeImage, alt: 'A Sierra Socks display inside a retail store', position: '50% 30%' },
  },
  cta: {
    title: 'Looking for a legwear partner?',
    text: 'Discuss wholesale, sourcing, or private-label requirements with our experienced team.',
    label: 'Contact Our Team',
    href: '/contact/?topic=private-label',
  },
} as const
