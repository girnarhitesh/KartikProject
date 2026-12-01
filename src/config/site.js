/** Central site metadata for SEO and branding. Update domain before production. */
export const site = {
  name: 'Karimnagar Gold Rate',
  tagline: 'Gold rate & smart calculator',
  url: import.meta.env.VITE_SITE_URL || 'https://www.karimnagargoldrate.com',
  locale: 'en_IN',
  description:
    'Check indicative 22K and 24K gold rates in Karimnagar, calculate gold quantity from your budget, estimate jewellery costs and explore gold price trends.',
  keywords: [
    'gold rate Karimnagar',
    'gold price today Karimnagar',
    '22K gold rate',
    '24K gold rate',
    'gold calculator',
    'Telangana gold price',
  ],
  location: {
    city: 'Karimnagar',
    region: 'Telangana',
    country: 'IN',
  },
  pages: {
    home: '/',
    about: '/about.html',
    contact: '/contact.html',
    terms: '/terms-and-conditions.html',
    privacy: '/privacy-policy.html',
  },
}
