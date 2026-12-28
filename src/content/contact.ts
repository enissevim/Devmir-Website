import { site } from '@/content/site'

export const contactMeta = {
  title: 'Contact Devmir | Start a Conversation',
  description:
    'Contact Devmir Legwear Inc. to discuss U.S. market entry, retail partnerships, product sourcing, or operational support. Based in Pittsboro, North Carolina.',
  path: '/contact/',
  image: `${site.url}/og-contact.jpg`,
  imageAlt: 'Contact Devmir Legwear Inc. in Pittsboro, North Carolina',
}

export const contactContent = {
  hero: {
    eyebrow: 'Contact and partnerships',
    title: "Let's build something together.",
    text: 'Whether you are entering the U.S. market, sourcing products, or looking for a wholesale or retail partner, we would like to hear from you.',
  },

  intro: {
    eyebrow: "Let's connect",
    title: "Tell us what you're building.",
    text: 'We welcome inquiries from manufacturers, brands, retailers, wholesalers, and customers.',
  },

  form: {
    name: 'contact',
    fields: {
      helpOptions: [
        { value: 'market-entry', label: 'U.S. Market Entry' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'sourcing', label: 'Sourcing' },
        { value: 'retail-wholesale', label: 'Retail / Wholesale' },
        { value: 'private-label', label: 'Private Label' },
        { value: 'ecommerce', label: 'E-Commerce' },
        { value: 'fulfillment', label: 'Fulfillment' },
        { value: 'brand-partnership', label: 'Brand Partnership' },
        { value: 'other', label: 'Other' },
      ],
    },
    submitLabel: 'Send message',
    businessLabel: 'Your message',
    helpLabel: 'What can we help with?',
    successMessage:
      'Thanks for reaching out. We will read your message and get back to you.',
  },
} as const
