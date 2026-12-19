type LoaderParams = { src: string; width: number; quality?: number };

const DEFAULT_QUALITY = 75;

export default function netlifyImageLoader({
  src,
  width,
  quality
}: LoaderParams) {
  if (process.env.NODE_ENV === 'development' || src.endsWith('.svg')) {
    return src;
  }
  const params = new URLSearchParams({
    url: src,
    w: String(width),
    q: String(quality ?? DEFAULT_QUALITY)
  });
  return `/.netlify/images?${params}`;
}
