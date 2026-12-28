import argyle from '@/assets/images/sierra-socks-argyle.jpg'
import solids from '@/assets/images/sierra-socks-solids.jpg'
import striped from '@/assets/images/sierra-socks-striped.jpg'
import wallImage from '@/assets/images/sierra-socks-wall.jpg'
import { site } from '@/content/site'

export const sierraSocksMeta = {
  title: 'Sierra Socks | Wholesale, Private Label, and Legwear | Devmir',
  description:
    'Sierra Socks is the legwear business of Devmir: wholesale, private label, school uniform socks and tights, and direct-to-consumer sales, backed by more than 25 years in textiles.',
  path: '/sierra-socks/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const sierraSocksContent = {
  hero: {
    headline: 'Sierra Socks: more than 25\u00a0years in legwear.',
    paragraph:
      'Socks are where we started. Sierra Socks supplies retailers, uniform companies, and shoppers with legwear we develop with manufacturers we know well.',
    primaryCta: { label: 'Ask about wholesale', href: '/contact/' },
    secondaryCta: { label: 'Visit the store', href: 'https://www.sierrasocks.com/' },
    photos: {
      left: { src: argyle, alt: 'A stack of folded argyle socks in five colors' },
      main: { src: striped, alt: 'Striped Sierra Socks fanned out in several colors' },
      right: { src: solids, alt: 'Dress socks in solid colors laid out on wood' },
    },
  },

  business: {
    headline: 'What the business does',
    items: [
      {
        title: 'Wholesale and retail programs',
        text: 'Legwear for department stores, small retailers, and wholesale customers.',
      },
      {
        title: 'Private label',
        text: 'Socks and tights developed under your brand. We have done this for department stores and retailers for years.',
      },
      {
        title: 'School uniforms',
        text: 'Uniform socks and tights for uniform companies and families.',
      },
      {
        title: 'Product development and sourcing',
        text: 'Yarns, fit, and finish worked out with our manufacturing partners.',
      },
      {
        title: 'Quality control',
        text: 'Factory coordination and oversight, so repeat orders match the first one.',
      },
      {
        title: 'Direct to customers',
        text: 'Our own online store, stocked and shipped from Pittsboro.',
      },
    ],
  },

  range: {
    headline: 'The range',
    text: "Men's, women's, and children's legwear, for work, school, sport, and everyday wear.",
    items: [
      'Dress and casual socks',
      'Athletic and performance socks',
      'Compression and diabetic socks',
      'School uniform socks',
      'Tights and hosiery',
      'Baby and kids socks',
      'Hiking and outdoor socks',
      'Knee-high and no-show styles',
    ],
    image: wallImage,
    imageAlt: 'A wall of Sierra Socks in dozens of colors and patterns',
  },

  cta: {
    headline: 'Need a legwear supplier?',
    line: 'Tell us about your store or brand, and what you need made.',
  },
} as const
