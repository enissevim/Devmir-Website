import aerialImage from '@/assets/images/devmir-aerial.jpg'
import storeImage from '@/assets/images/sierra-socks-store.jpg'
import { site } from '@/content/site'

export const aboutMeta = {
  title: 'About Devmir Legwear | Pittsboro, North Carolina Since 2002',
  description:
    'Devmir Legwear began in Pittsboro, North Carolina, in 2002 with socks. Today we run Sierra Socks and Wear Sierra, and make, sell, and ship across the U.S.',
  path: '/about/',
  image: `${site.url}/og-about.jpg`,
  imageAlt: 'About Devmir Legwear Inc., established in 2002',
}

export const aboutContent = {
  hero: {
    headline: 'A Pittsboro company since 2002.',
    paragraphs: [
      'Devmir was founded in Pittsboro, North Carolina, in 2002. We worked with legwear and with wholesale buyers who cared about quality and consistency.',
      'Socks led us into manufacturing. Manufacturing led to brands of our own, then to retail shelves and online orders. It all still happens within the same company.',
    ],
    image: aerialImage,
    imageAlt: 'The Devmir offices and warehouse in Pittsboro, seen from above',
  },

  video: {
    headline: 'Come on in.',
    paragraph:
      'Take a look around our offices, showroom, and warehouse, home to Wear Sierra and Sierra Socks.',
    src: '/media/wear-sierra-about-us.mp4',
    poster: '/media/wear-sierra-about-us-poster.jpg',
    label: 'Video tour of the Devmir offices, showroom, and warehouse (no sound)',
  },

  timeline: {
    headline: 'How we grew',
    steps: [
      { year: '2002', text: 'Devmir opens in Pittsboro, selling socks to wholesale buyers.' },
      { year: '2008', text: 'Sierra Socks begins donating a pair for every pair bought.' },
      {
        year: 'Today',
        text: 'Two brands of our own, sold in national retailers, marketplaces, and online.',
      },
    ],
  },

  values: {
    headline: 'What matters to us',
    image: storeImage,
    imageAlt: 'A Sierra Socks display inside a retail store',
    items: [
      {
        title: 'Long relationships',
        text: 'We have worked with many of our manufacturers for years, and we plan to keep it that way.',
      },
      {
        title: 'Good materials',
        text: 'We care how things feel, how long they last, and how they are made.',
      },
      {
        title: 'Dependable service',
        text: 'Good products, fair value, and people who answer when you call.',
      },
    ],
  },
} as const
