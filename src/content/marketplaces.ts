import apparelImage from '@/assets/images/showroom-apparel.jpg'
import { site } from '@/content/site'

export const marketplacesMeta = {
  title: 'Marketplaces | More Than 10 Sales Channels | Devmir',
  description:
    "Devmir sells through its own stores and major U.S. platforms, including Kohl's, Target Plus, JCPenney, Amazon, Walmart, Wayfair, and Etsy.",
  path: '/marketplaces/',
  image: `${site.url}/og-default.jpg`,
  imageAlt: 'Devmir: Built on relationships',
}

export const marketplacesContent = {
  hero: {
    eyebrow: 'E-commerce and marketplaces',
    title: 'Greater reach through multiple channels.',
    text: 'Devmir combines manufacturing knowledge and U.S. operations with direct-to-consumer retail and major marketplace experience.',
  },
  network: {
    eyebrow: 'Our sales network',
    title: 'Established retail and digital channels.',
    text: 'Across Wear Sierra and Sierra Socks, we sell through more than 10 channels, including these.',
    note: 'Channels vary by brand and product category.',
  },
  wearSierra: {
    eyebrow: 'Wear Sierra',
    title: 'More than a storefront.',
    paragraphs: [
      'Wear Sierra is our multi-category e-commerce business, bringing together our own products and more than 20 brands across apparel, footwear, accessories, home, and other lifestyle categories.',
      'We run our own Shopify store alongside marketplace listings, so we know what each channel asks of a product.',
    ],
    photo: { src: apparelImage, alt: 'Knit sweaters, polo shirts, and T-shirts in the Devmir showroom' },
  },
  expertise: {
    eyebrow: 'Operational expertise',
    title: 'Behind every listing is an operation.',
    items: [
      { title: 'Catalog management', text: 'Product data, images, variations, attributes, search optimization, and merchandising.' },
      { title: 'Marketplace operations', text: 'Channel-specific requirements, product onboarding, listing management, and pricing coordination.' },
      { title: 'Inventory and fulfillment', text: 'Stock availability, product preparation, domestic delivery, and order processing.' },
      { title: 'Retail growth', text: 'Product positioning, digital marketing, sales performance review, and category expansion.' },
    ],
  },
  cta: {
    title: 'Bring your products to new customers.',
    text: 'Explore partnership models for your brand or manufacturing business.',
  },
} as const
