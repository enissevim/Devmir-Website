import dotsImage from '@/assets/images/sierra-socks-dots.jpg'
import apparelImage from '@/assets/images/showroom-apparel.jpg'
import makerplaceLogo from '@/assets/logos/makerplace.png'
import faireLogo from '@/assets/logos/faire.svg'
import cencoraLogo from '@/assets/logos/cencora.png'
import kohlsLogo from '@/assets/logos/kohls.svg'
import targetLogo from '@/assets/logos/target.svg'
import jcpenneyLogo from '@/assets/logos/jcpenney.svg'
import amazonLogo from '@/assets/logos/amazon.svg'
import walmartLogo from '@/assets/logos/walmart.svg'
import wayfairLogo from '@/assets/logos/wayfair.svg'
import etsyLogo from '@/assets/logos/etsy.svg'
import googleShoppingLogo from '@/assets/logos/google-shopping.svg'
import sierraSocksLogo from '@/assets/images/sierra-socks-logo.png'
import wearSierraLogo from '@/assets/images/wear-sierra-logo.png'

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

// Height is set per logo so they all look about the same size.
export const channels = [
  { name: "Kohl's", logo: kohlsLogo, height: 34 },
  { name: 'Target', logo: targetLogo, height: 66 },
  { name: 'JCPenney', logo: jcpenneyLogo, height: 30 },
  { name: 'Amazon', logo: amazonLogo, height: 36 },
  { name: 'Walmart', logo: walmartLogo, height: 30 },
  { name: 'Wayfair', logo: wayfairLogo, height: 34 },
  { name: 'Etsy', logo: etsyLogo, height: 38 },
  { name: 'Google Shopping', logo: googleShoppingLogo, height: 56 },
  { name: 'Faire', logo: faireLogo, height: 18 },
  { name: 'Cencora', logo: cencoraLogo, height: 22 },
  { name: 'MakerPlace by Michaels', logo: makerplaceLogo, height: 24 },
  { name: 'Wear Sierra', logo: wearSierraLogo, height: 32 },
  { name: 'Sierra Socks', logo: sierraSocksLogo, height: 34 },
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
    image: apparelImage,
    imageAlt: 'Colorful shirts, sweaters and caps on display in the Devmir showroom',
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
