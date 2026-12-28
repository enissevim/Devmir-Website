import tradeShowMeeting from '@/assets/images/trade-show-meeting.jpg'
import tradeShowTeam from '@/assets/images/trade-show-team.jpg'
import aerialImage from '@/assets/images/devmir-aerial.jpg'
import buildingImage from '@/assets/images/devmir-building.jpg'
import storeImage from '@/assets/images/sierra-socks-store.jpg'
import textilesImage from '@/assets/images/warehouse-textiles.jpg'
import { site } from '@/content/site'

export const aboutMeta = {
  title: 'About Devmir Legwear | Pittsboro, North Carolina Since 2002',
  description:
    'Devmir was founded in Pittsboro, North Carolina, in 2002. From legwear and wholesale into manufacturing, brands, retail, e-commerce, and U.S. fulfillment, all within the same company.',
  path: '/about/',
  image: `${site.url}/og-about.jpg`,
  imageAlt: 'About Devmir Legwear Inc., established in 2002',
}

export const aboutContent = {
  hero: {
    headline: 'Built on relationships since 2002.',
    paragraphs: [
      'Devmir was founded in Pittsboro, North Carolina, in 2002. We worked with legwear and with wholesale buyers who cared about quality and consistency.',
      'Socks led us into manufacturing. Manufacturing led to brands of our own, then to retail shelves and online orders. It all still happens within the same company.',
    ],
    photos: {
      left: {
        src: buildingImage,
        alt: 'The Devmir building in Pittsboro, North Carolina',
        position: 'object-[72%_50%]',
      },
      main: {
        src: aerialImage,
        alt: 'The Devmir offices and warehouse in Pittsboro, seen from above',
      },
      right: {
        src: textilesImage,
        alt: 'Folded textiles and boxed stock in the Devmir warehouse',
        position: 'object-[22%_50%]',
      },
    },
  },

  video: {
    headline: 'Come on in.',
    paragraph:
      'Take a look around our offices, showroom, and warehouse, home to Wear Sierra and Sierra Socks.',
    src: '/media/wear-sierra-about-us.mp4',
    poster: '/media/wear-sierra-about-us-poster.jpg',
    label: 'Video tour of the Devmir offices, showroom, and warehouse (no sound)',
  },

  story: {
    headline: 'Founded in legwear. Built through experience.',
    paragraph:
      'Over the years, we grew from legwear and wholesale into manufacturing, our own brands, retail, e-commerce, and U.S. fulfillment.',
    steps: [
      'Legwear and wholesale',
      'Manufacturing',
      'Our own brands',
      'Retail',
      'E-commerce and marketplaces',
      'U.S. fulfillment',
    ],
    quote:
      "We didn't learn the market from the outside. We learned it by doing the work, one product and one order at a time.",
  },

  tradeShows: {
    headline: 'We like to meet in person.',
    text: 'At trade shows, you can see the socks, feel the yarn, and sit down with us to talk through what you need.',
    photos: [
      {
        src: tradeShowMeeting,
        alt: 'A meeting around a table at our trade show booth, under the Sierra Socks and Dore signs',
      },
      {
        src: tradeShowTeam,
        alt: 'Three people at a table with laptops in the Sierra Socks trade show booth',
      },
    ],
  },

  makingSelling: {
    headline: 'We know the product from both ends.',
    text: 'That hands-on experience is what we bring to every partnership.',
    items: [
      {
        title: 'Making',
        text: "We have long-standing relationships with international manufacturers, supporting product sourcing, development, wholesale, and private-label programs. We know the production side because we've lived it.",
      },
      {
        title: 'Selling',
        text: 'We run Sierra Socks and Wear Sierra ourselves, operate U.S. warehousing and fulfillment, and sell across major retail, e-commerce, and marketplace channels.',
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

  workWithUs: {
    headline: 'Find the right place to start',
    cards: [
      {
        title: 'Entering the U.S. market',
        text: 'Strategy, retail and marketplace access, and U.S.-based operations for established international companies.',
        cta: { label: 'U.S. market entry', href: '/u-s-market-entry/' },
      },
      {
        title: 'Sourcing and supply',
        text: 'Product sourcing, private-label development, and fulfillment support for U.S. retailers, marketplaces, and wholesalers.',
        cta: { label: 'Retailers and partners', href: '/u-s-retailers-partners/' },
      },
    ],
  },
} as const
