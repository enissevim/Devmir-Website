export const givingBack = {
  headline: 'Buy one, give one',
  text: 'Every time a pair is bought at SierraSocks.com, we donate a pair to someone in need. We started in 2008, and local Salvation Army chapters and other partners help the socks reach people who need them most.',
} as const

export const whereWeSell = {
  stripLabel: 'Retailers we sell through',
  retailers: ["Kohl's", 'Target', 'JCPenney', 'Amazon', 'Walmart'],
  caption:
    'Selected channels. Our U.S. network also includes additional retail, e-commerce, wholesale, and private-label relationships.',
} as const

export const contactBand = {
  headline: "We're here to talk.",
  line: "A Pittsboro, North Carolina team. Tell us what you're building.",
  cta: { label: "Let's talk", href: '/contact/' },
} as const

export const channels = {
  headline: 'Where our products sell',
  text: 'We sell through our own stores and through national retailers and marketplaces, and we keep adding new ways for shoppers to find us.',
  groups: [
    { title: 'Our own online stores', items: ['WearSierra.com', 'SierraSocks.com'] },
    {
      title: 'Retailers and marketplaces',
      items: ['Amazon', 'Walmart', 'Target', "Kohl's", 'JCPenney'],
    },
    { title: 'What we are building toward', items: ['Google Shopping', 'AI-assisted shopping'] },
  ],
} as const
