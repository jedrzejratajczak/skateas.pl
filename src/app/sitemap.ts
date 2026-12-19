import type { MetadataRoute } from 'next';

import { galleryPhotos, heroPhoto } from '@/content/images';
import { offers } from '@/content/offers';
import { routes } from '@/content/routes';
import { site } from '@/content/site';

export const dynamic = 'force-static';

const absolute = (path: string) => new URL(path, site.url).href;

const imagesFor = (path: string) => {
  if (path === '/') {
    return [heroPhoto.src, ...offers.map(offer => offer.image)];
  }
  if (path === '/galeria') {
    return galleryPhotos.map(photo => photo.src);
  }
  const offer = offers.find(item => item.href === path);
  return offer ? [offer.image] : [];
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => ({
    url: absolute(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: imagesFor(route.path).map(absolute)
  }));
}
