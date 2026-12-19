export type Picture = { src: string; width: number; height: number };

const picture = (src: string, width: number, height: number): Picture => ({
  src,
  width,
  height
});

export const commentPairs: [Picture, Picture][] = [
  [
    picture('/home/comments/comment5.webp', 683, 343),
    picture('/home/comments/comment2.webp', 638, 150)
  ],
  [
    picture('/home/comments/comment8.webp', 691, 264),
    picture('/home/comments/comment4.webp', 636, 216)
  ],
  [
    picture('/home/comments/comment6.webp', 691, 344),
    picture('/home/comments/comment3.webp', 637, 195)
  ],
  [
    picture('/home/comments/comment7.webp', 688, 308),
    picture('/home/comments/comment1.webp', 635, 240)
  ]
];

export type GalleryPhoto = Picture & {
  layout: 'standard' | 'tall' | 'wide' | 'large';
};

const photo = (
  src: string,
  width: number,
  height: number,
  layout: GalleryPhoto['layout']
): GalleryPhoto => ({ src, width, height, layout });

export const galleryPhotos: GalleryPhoto[] = [
  photo('/home/gallery/gallery1.webp', 1536, 2048, 'tall'),
  photo('/home/gallery/gallery2.webp', 2048, 1536, 'standard'),
  photo('/home/gallery/gallery3.webp', 1204, 806, 'standard'),
  photo('/home/gallery/gallery4.webp', 2048, 957, 'wide'),
  photo('/home/gallery/gallery5.webp', 2048, 1536, 'standard'),
  photo('/home/gallery/gallery6.webp', 2000, 1333, 'standard'),
  photo('/home/gallery/gallery7.webp', 2048, 1536, 'large'),
  photo('/home/gallery/gallery8.webp', 2000, 1333, 'standard'),
  photo('/home/gallery/gallery9.webp', 1200, 1800, 'tall'),
  photo('/home/gallery/gallery10.webp', 2048, 1365, 'standard'),
  photo('/home/gallery/gallery11.webp', 2048, 1536, 'wide'),
  photo('/home/gallery/gallery12.webp', 2048, 1365, 'standard'),
  photo('/home/gallery/gallery13.webp', 1532, 2048, 'standard'),
  photo('/home/gallery/gallery14.webp', 2455, 3682, 'large')
];

export const galleryPreview: string[] = [
  '/home/mini-gallery/gallery1.webp',
  '/home/mini-gallery/gallery2.webp',
  '/home/mini-gallery/gallery3.webp',
  '/home/mini-gallery/gallery4.webp'
];

export const camp = {
  poster: picture('/stc/stc_plakat.png', 1414, 2000),
  schedule: picture('/stc/stc_harmonogram.png', 723, 1024)
};
