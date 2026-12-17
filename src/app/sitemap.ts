import type { MetadataRoute } from 'next';
import { nearbyPlaces } from '@/data/nearby';
import { localizedAlternates } from '@/i18n/site-metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/nearby', ...nearbyPlaces.map(({ slug }) => `/nearby/${slug}`)];
  return paths.flatMap(path => ['zh', 'en'].map(locale => ({
    url: localizedAlternates(locale, path).canonical,
  })));
}
