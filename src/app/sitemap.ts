import { MetadataRoute } from 'next';
import { companies } from '@/data/companies';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://SITE-DOMAIN.com';
  const staticPages = ['', '/hizmetler', '/iletisim'].map(path => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const companyPages = companies.map(c => ({
    url: `${base}/sirketler/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...companyPages];
}
