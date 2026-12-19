import type { MetadataRoute } from 'next';

import { routes } from '@/content/routes';
import { site } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => ({
    url: new URL(route.path, site.url).href,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
