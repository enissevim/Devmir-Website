import argyleImage from '@/assets/images/sierra-socks-argyle.jpg'
import storeImage from '@/assets/images/sierra-socks-store.jpg'
import warehouseImage from '@/assets/images/warehouse.jpg'
import { site } from '@/content/site'

export const capabilitiesMeta = {
  title: 'Our Capabilities | From Manufacturing to the Customer | Devmir',
  description:
    'Product development, sourcing in Türkiye, quality control, private label, importing, U.S. warehousing, fulfillment, and e-commerce management, connected under one company.',
  path: '/capabilities/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const capabilitiesContent = {
  hero: {
    headline: 'From the manufacturing floor to the customer.',
    paragraph:
      'Devmir does more than make and ship products. With more than 20 years in textiles, sourcing, and U.S. retail, we can support a product at every stage, or only at the stage where you need help.',
    primaryCta: { label: "Let's talk", href: '/contact/' },
    secondaryCta: { label: 'See each stage', href: '#stages' },
    photos: {
      left: {
        src: argyleImage,
        alt: 'A stack of folded argyle socks in five colors',
      },
      main: {
        src: warehouseImage,
        alt: 'Shelves of boxed products in the Devmir warehouse',
      },
      right: {
        src: storeImage,
        alt: 'A Sierra Socks display inside a retail store',
        position: 'object-top',
      },
    },
  },

  stages: {
    headline: 'Connected capabilities, not separate services',
    text: 'The people who source a product work with the people who store it, list it, and ship it. That is what keeps it moving.',
    groups: [
      {
        title: 'Make',
        items: [
          {
            title: 'Product development',
            text: 'Helping customers identify, develop, and bring products to market.',
          },
          {
            title: 'Manufacturing and sourcing',
            text: 'Established international manufacturing relationships, particularly in Türkiye.',
          },
          {
            title: 'Quality assurance',
            text: 'Factory coordination, product inspections, and ongoing quality control.',
          },
          {
            title: 'Private label',
            text: 'Products developed for customers under their own brands.',
          },
        ],
      },
      {
        title: 'Move',
        items: [
          {
            title: 'Import and export',
            text: 'Managing international sourcing, shipping, and import operations.',
          },
          {
            title: 'U.S. warehousing',
            text: 'East Coast warehouse operations in Pittsboro, North Carolina.',
          },
          {
            title: 'Distribution and fulfillment',
            text: 'Inventory management, order processing, and shipping.',
          },
        ],
      },
      {
        title: 'Sell',
        items: [
          {
            title: 'E-commerce management',
            text: 'Running online stores, product catalogs, listings, and sales channels.',
          },
          {
            title: 'Marketplaces and retail',
            text: 'Product setup, inventory planning, and day-to-day coordination.',
          },
          {
            title: 'Wholesale',
            text: 'Programs for retailers, uniform companies, and distributors.',
          },
        ],
      },
    ],
  },

  global: {
    headline: 'Made with partners in Türkiye. Run from North Carolina.',
    text: "Long-standing factory relationships are the start of our work, not the end of it. Our team follows the product across the ocean and into our own warehouse.",
    steps: [
      {
        title: 'Factory partners',
        text: 'We work with manufacturers we know, particularly in Türkiye, on materials, samples, and production.',
      },
      {
        title: 'Quality control',
        text: 'We coordinate with the factory and check products against what was agreed.',
      },
      {
        title: 'International shipping',
        text: 'We manage the shipping and import work that brings goods into the U.S.',
      },
      {
        title: 'Pittsboro warehouse',
        text: 'We store, pack, and ship from our own building in North Carolina.',
      },
    ],
  },

  ecommerce: {
    headline: 'We run online stores, so we know what they need.',
    text: 'Wear Sierra and Sierra Socks are our own stores. We do this work for ourselves every day.',
    items: [
      {
        title: 'Catalogs and listings',
        text: 'Product selection, descriptions, photography, and search optimization.',
      },
      {
        title: 'Merchandising and marketing',
        text: 'Collections, promotions, and digital marketing that help shoppers find products.',
      },
      {
        title: 'Marketplace operations',
        text: 'Listings, inventory, and requirements for each place a product is sold.',
      },
      {
        title: 'Orders and customers',
        text: 'Inventory, fulfillment, shipping, and customer service.',
      },
    ],
    cta: { label: 'See how Wear Sierra works', href: '/wear-sierra/' },
  },

  cta: {
    headline: 'Which part can we help with?',
    line: "Tell us where your product is today and where you'd like it to go.",
  },
} as const
