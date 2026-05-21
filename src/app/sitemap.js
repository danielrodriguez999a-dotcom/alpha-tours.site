import { site } from '@/data/site';
import { locales } from '@/i18n/routing';

const routes = ['', '/destinos', '/experiencias', '/catalogos', '/about', '/contacto'];

export default function sitemap() {
  const now = new Date();
  const entries = [];
  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${site.url}/${locale}${route}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8
      });
    }
  }
  return entries;
}
