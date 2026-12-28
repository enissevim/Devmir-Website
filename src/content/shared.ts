import dotsImage from '@/assets/images/sierra-socks-dots.jpg'
import tableclothImage from '@/assets/images/wear-sierra-tablecloth.jpg'

export type FeatureIcon = 'factory' | 'globe' | 'box' | 'shop' | 'screen' | 'truck'

export const features: readonly { icon: FeatureIcon; title: string; text: string }[] = [
  {
    icon: 'factory',
    title: 'Manufacturing and development',
    text: 'Product specifications, materials, production coordination, and private-label textile development.',
  },
  {
    icon: 'globe',
    title: 'Global sourcing',
    text: 'Long-standing supplier relationships, competitive sourcing, and factory-level quality oversight.',
  },
  {
    icon: 'box',
    title: 'Wholesale and private label',
    text: 'Product programs, packaging, labeling, and supply solutions built around retailer requirements.',
  },
  {
    icon: 'shop',
    title: 'Retail and brand development',
    text: 'Firsthand experience with merchandising, positioning, pricing, and customer expectations.',
  },
  {
    icon: 'screen',
    title: 'E-commerce and marketplaces',
    text: 'Product onboarding, catalog management, marketplace listings, and digital retail operations.',
  },
  {
    icon: 'truck',
    title: 'Import, logistics, and fulfillment',
    text: 'International trade experience with U.S. warehousing, distribution, and order fulfillment.',
  },
]

export const channels = [
  { name: "Kohl's", kind: 'Marketplace' },
  { name: 'Target Plus', kind: 'Marketplace', color: '#a22626' },
  { name: 'JCPenney', kind: 'Marketplace' },
  { name: 'Amazon', kind: 'Marketplace', color: '#343b40' },
  { name: 'Walmart', kind: 'Marketplace', color: '#19537d' },
  { name: 'Wayfair', kind: 'Marketplace' },
  { name: 'Etsy', kind: 'Marketplace' },
  { name: 'Google Shopping', kind: 'Product discovery' },
  { name: 'Wear Sierra', kind: 'Our own store' },
  { name: 'Sierra Socks', kind: 'Our own store' },
] as const

export const brandCards = [
  {
    eyebrow: 'Our roots in legwear',
    name: 'Sierra Socks',
    text: 'An established hosiery business built on decades of textile expertise, serving wholesale, private-label, and direct-to-consumer customers.',
    tags: ['Wholesale', 'Private label', 'Legwear'],
    image: dotsImage,
    imageAlt: 'Navy Sierra Socks with bright polka dots',
    page: '/sierra-socks/',
    store: 'https://www.sierrasocks.com/',
  },
  {
    eyebrow: 'Our multi-category retail brand',
    name: 'Wear Sierra',
    text: 'A curated marketplace for style, comfort, and home, connecting our own products and more than 20 brands with U.S. shoppers.',
    tags: ['E-commerce', 'Retail marketplaces', 'Brand partners'],
    image: tableclothImage,
    imageAlt: 'A lemon print tablecloth on a dining table',
    page: '/wear-sierra/',
    store: 'https://www.wearsierra.com/',
  },
] as const

export const givingBack = {
  eyebrow: 'Giving back',
  headline: 'Buy one, give one.',
  text: 'Every time a pair is bought at SierraSocks.com, we donate a pair to someone in need. We started in 2008, and local Salvation Army chapters and other partners help the socks reach people who need them most.',
} as const

export const generalCta = {
  title: "Let's build your next opportunity.",
  text: "Whether you're a manufacturer, brand, retailer, or wholesale customer, we welcome a conversation.",
} as const
