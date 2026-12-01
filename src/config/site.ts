export const siteConfig = {
  name: 'RENOVA',
  legalName: 'RENOVA Event Solutions',
  domain: 'https://renovastands.com',
  email: 'renova.2589@gmail.com',
  phones: [
    { display: '+1 (770) 865-7552', raw: '+17708657552' },
    { display: '+1 (470) 406-7065', raw: '+14704067065' },
  ],
  whatsappNumber: '17708657552',
  address: {
    street: '390 W Pike St',
    city: 'Lawrenceville',
    region: 'GA',
    postalCode: '30046',
    metro: 'Atlanta, Georgia, USA',
    full: '390 W Pike St, Lawrenceville, GA 30046',
  },
  mapsEmbedUrl:
    'https://www.google.com/maps?q=390%20W%20Pike%20St%2C%20Lawrenceville%2C%20GA%2030046&output=embed',
  hours: {
    en: 'Mon - Sat: 8:00 AM - 5:00 PM',
    es: 'Lun - Sáb: 8:00 a. m. - 5:00 p. m.',
  },
  social: {
    facebook: 'https://www.facebook.com/renovaevents',
    instagram: 'https://www.instagram.com/renovaevents',
    twitterHandle: '@renovastands',
  },
  ogImage: '/images/hero/scenography.webp',
  creator: {
    name: 'The D&D',
    url: 'https://thedid.space',
  },
} as const;
