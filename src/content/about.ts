import frontImage from '@/assets/images/devmir-front.jpg'
import showroomImage from '@/assets/images/showroom-wide.jpg'
import entranceImage from '@/assets/images/sierra-socks-entrance.jpg'
import sockRacksImage from '@/assets/images/sock-racks.jpg'
import tradeShowMeeting from '@/assets/images/trade-show-meeting.jpg'
import tradeShowTeam from '@/assets/images/trade-show-team.jpg'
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
    eyebrow: 'About Devmir',
    title: 'We know both sides of the business.',
    text: 'Founded in 2002 and built on relationships, Devmir Legwear Inc. has grown from legwear and wholesale into a diversified U.S. retail, sourcing, and e-commerce company.',
  },

  foundation: {
    eyebrow: 'Our foundation',
    title: 'Experience earned from the factory floor.',
    paragraphs: [
      'Our roots are in textile manufacturing, international sourcing, and legwear. Over more than two decades, we have built relationships with manufacturers, retailers, and wholesale customers while learning what it takes to bring products to market.',
      "We didn't learn the market from the outside. We learned it by doing the work, one product and one order at a time.",
    ],
    photo: {
      src: frontImage,
      alt: 'The Devmir building in Pittsboro, North Carolina',
    },
  },

  perspective: {
    eyebrow: 'Our perspective',
    title: 'Making and selling belong together.',
    sides: [
      {
        title: 'Making products',
        text: 'We understand the details that matter before a product ever leaves a factory.',
        ticks: [
          'Production economics and material selection',
          'Supplier communication and product development',
          'Quality, labeling, and packaging requirements',
          'International shipping coordination',
        ],
      },
      {
        title: 'Selling products',
        text: 'We understand what happens once products reach the market.',
        ticks: [
          'Retail positioning and pricing',
          'Wholesale and private-label programs',
          'Marketplace listing and catalog requirements',
          'Inventory, fulfillment, and customer service',
        ],
      },
    ],
  },

  video: {
    eyebrow: 'Our home in Pittsboro',
    headline: 'Come on in.',
    paragraph:
      'Take a look around our offices, showroom, and warehouse, home to Wear Sierra and Sierra Socks.',
    src: '/media/wear-sierra-about-us.mp4',
    poster: '/media/wear-sierra-about-us-poster.jpg',
    label: 'Video tour of the Devmir offices, showroom, and warehouse (no sound)',
    photos: [
      { src: entranceImage, alt: 'The Sierra Socks entrance at the Devmir building' },
      { src: showroomImage, alt: 'Sweaters, scarves, and socks in the Devmir showroom' },
      { src: sockRacksImage, alt: 'Patterned Sierra Socks on display in the showroom' },
    ],
  },

  tradeShows: {
    eyebrow: 'Face to face',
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

  values: {
    eyebrow: 'What matters to us',
    headline: 'Good work, and people who answer when you call.',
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

  brands: { eyebrow: 'Our businesses', title: 'Two brands, one foundation.' },
} as const
