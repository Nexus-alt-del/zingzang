import { Company } from '@/types/company';

export function generateCompanyJsonLd(company: Company) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: company.name,
    description: company.description,
    telephone: company.phone,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address,
      addressLocality: 'Hatay',
      addressCountry: 'TR',
    },
    areaServed: company.serviceAreas,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Araç Eskort Hizmetleri',
      itemListElement: company.services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service,
        },
      })),
    },
  };
}

export function generateHomePageJsonLd(companies: Company[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Hatay Araç Eskort Firmaları',
    itemListElement: companies.map((company, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: company.name,
      url: `https://SITE-DOMAIN.com/sirketler/${company.slug}`,
    })),
  };
}
