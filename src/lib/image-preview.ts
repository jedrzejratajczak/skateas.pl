import { getImageProps } from 'next/image';
import { preload } from 'react-dom';

export const OFFER_HERO_SIZES =
  '(min-width: 1024px) 460px, (min-width: 640px) 440px, 100vw';

export const LIGHTBOX_SIZES = '100vw';

const previews = new Map<string, string>();
const warmed = new Set<string>();

export function rememberPreview(src: string, image: HTMLImageElement | null) {
  if (image?.currentSrc) {
    previews.set(src, image.currentSrc);
  }
}

export function getPreview(src: string) {
  return previews.get(src);
}

export function warmImage(src: string, sizes: string) {
  const key = `${src}|${sizes}`;
  if (warmed.has(key)) {
    return;
  }
  warmed.add(key);
  const { props } = getImageProps({ src, alt: '', fill: true, sizes });
  preload(props.src, {
    as: 'image',
    imageSrcSet: props.srcSet,
    imageSizes: props.sizes,
    fetchPriority: 'high'
  });
}
