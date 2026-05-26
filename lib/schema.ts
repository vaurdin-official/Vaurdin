// lib/schema.ts
//check
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Vaurdin',
  url: 'https://vaurdin.in',
  logo: 'https://vaurdin.in/logo-transparent.svg',
  description: 'Building Digital Solutions That Scale. Web development, mobile apps, UI/UX design and digital services.',
  sameAs: [
    'https://www.linkedin.com/company/vaurdin',
    'https://twitter.com/vaurdin',
    'https://www.instagram.com/vaurdintech',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Support',
    email: 'contact@vaurdin.in',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Faridabad',
    addressLocality: 'Faridabad',
    addressRegion: 'Haryana',
    postalCode: '121004',
    addressCountry: 'IN',
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Vaurdin',
  image: 'https://vaurdin.in/logo-transparent.svg',
  description: 'Digital Agency offering web development, mobile app development, and UI/UX design services',
  url: 'https://vaurdin.in',
  telephone: '[Your Phone Number]',
  email: 'contact@vaurdin.in',
  priceRange: '₹₹',
  areaServed: 'IN',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Faridabad',
    addressLocality: 'Faridabad',
    addressRegion: 'Haryana',
    postalCode: '121004',
    addressCountry: 'IN',
  },
};

export const serviceSchema = (name: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  provider: {
    '@type': 'Organization',
    name: 'Vaurdin',
    url: 'https://vaurdin.in',
  },
  areaServed: 'IN',
});

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});
