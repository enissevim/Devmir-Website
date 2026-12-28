import showroomImage from '@/assets/images/showroom.jpg'
import warehouseImage from '@/assets/images/warehouse.jpg'
import sierraSocksLogo from '@/assets/images/sierra-socks-logo.png'
import wearSierraLogo from '@/assets/images/wear-sierra-logo.png'
import tableclothImage from '@/assets/images/wear-sierra-tablecloth.jpg'
import dotsImage from '@/assets/images/sierra-socks-dots.jpg'
import buildingImage from '@/assets/images/devmir-building.jpg'
import { site } from '@/content/site'

export const homeMeta = {
  title: 'Devmir Legwear | The Company Behind Sierra Socks and Wear Sierra',
  description:
    'Devmir Legwear is the Pittsboro, North Carolina company behind Sierra Socks and Wear Sierra. Making, selling, and shipping since 2002.',
  path: '/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir Legwear, the company behind Sierra Socks and Wear Sierra',
}

export const homeContent = {
  hero: {
    headline: 'In the business of everyday goods since 2002.',
    paragraph:
      "Devmir Legwear is a family of two brands, Sierra Socks and Wear Sierra. We make, sell, and ship products for everyday life, and we're based in Pittsboro, North Carolina.",
    primaryCta: { label: 'Work with us', href: '/contact/' },
    secondaryCta: { label: 'About the company', href: '/about/' },
    photos: {
      showroom: { src: showroomImage, alt: 'A wall of colorful socks in the Devmir showroom' },
      warehouse: { src: warehouseImage, alt: 'Shelves of boxed products in the Devmir warehouse' },
      building: { src: buildingImage, alt: 'The Devmir building in Pittsboro, North Carolina' },
    },
  },

  ourBrands: {
    headline: 'Our brands',
    brands: [
      {
        name: 'Sierra Socks',
        text: 'Everyday, performance, and compression socks for men, women, and kids. This is where we began.',
        logo: sierraSocksLogo,
        logoHeight: 135,
        image: dotsImage,
        href: 'https://www.sierrasocks.com/',
        cta: 'Visit Sierra Socks',
      },
      {
        name: 'Wear Sierra',
        text: 'Our online marketplace for clothing, accessories, and home goods, with our own products alongside brands we believe in.',
        logo: wearSierraLogo,
        logoHeight: 122,
        image: tableclothImage,
        href: 'https://www.wearsierra.com/',
        cta: 'Visit Wear Sierra',
      },
    ],
  },

  whatWeDo: {
    headline: 'What we do',
    items: [
      {
        title: 'Make',
        text: "We develop products with manufacturers we've known for years, many of them in Turkey.",
      },
      {
        title: 'Sell',
        text: 'We supply retailers, run our own online stores, and create private-label lines.',
      },
      {
        title: 'Ship',
        text: 'We store, pack, and send orders from the U.S.',
      },
    ],
    prompt: 'Want to work with us?',
    links: [
      { label: 'Manufacturers and brands', href: '/what-we-do/#manufacturers' },
      { label: 'Retailers and buyers', href: '/what-we-do/#retailers' },
    ],
  },

  ourStory: {
    headline: 'Our story',
    paragraphs: [
      'Devmir began in 2002 with socks and wholesale buyers who cared about quality. Socks led to manufacturing, then to brands of our own, then to stores and online shops across the country.',
      "We're still in Pittsboro, and we still learn this business one order at a time.",
    ],
    video: {
      // Starts just after the title card
      src: '/media/wear-sierra-about-us.mp4#t=2.8',
      poster: '/media/wear-sierra-about-us-poster.jpg',
    },
    cta: { label: 'More about us', href: '/about/' },
  },
} as const
