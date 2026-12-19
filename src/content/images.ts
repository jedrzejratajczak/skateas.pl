export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const picture = (
  src: string,
  width: number,
  height: number,
  alt: string
): Picture => ({ src, width, height, alt });

export const heroPhoto = picture(
  '/home/gallery/gallery6.webp',
  2000,
  1333,
  'Instruktor asekuruje dziecko na rampie'
);

export const heroSidePhoto = picture(
  '/home/gallery/gallery13.webp',
  1532,
  2048,
  'Dzieci w kaskach i ochraniaczach z deskorolkami w parku'
);

export const instructorPhoto = picture(
  '/home/adam.webp',
  905,
  1732,
  'Adam, instruktor Akademii Skateboardingu'
);

export const galleryPhotos: Picture[] = [
  picture(
    '/home/gallery/gallery7.webp',
    2048,
    1536,
    'Grupa dzieci z deskorolkami i instruktor na rampie skateparku'
  ),
  picture(
    '/home/gallery/gallery2.webp',
    2048,
    1536,
    'Warsztaty w sali: dzieci w kaskach i ochraniaczach ćwiczą na deskorolkach'
  ),
  picture(
    '/home/gallery/gallery1.webp',
    1536,
    2048,
    'Grupa dzieci z deskorolkami pozuje przy rampie na skateparku'
  ),
  picture(
    '/home/gallery/gallery6.webp',
    2000,
    1333,
    'Instruktor asekuruje dziecko na rampie'
  ),
  picture(
    '/home/gallery/gallery13.webp',
    1532,
    2048,
    'Dzieci w kaskach i ochraniaczach z deskorolkami w parku'
  ),
  picture(
    '/home/gallery/gallery4.webp',
    2048,
    957,
    'Duża grupa uczestników z deskorolkami na skateparku'
  ),
  picture(
    '/home/gallery/gallery5.webp',
    2048,
    1536,
    'Dzieci z deskorolkami podczas zajęć w parku'
  ),
  picture(
    '/home/gallery/gallery9.webp',
    1200,
    1800,
    'Rozgrzewka przed zajęciami w parku'
  ),
  picture(
    '/home/gallery/gallery10.webp',
    2048,
    1365,
    'Młodzież z deskorolkami podczas warsztatów w plenerze'
  ),
  picture(
    '/home/gallery/gallery3.webp',
    1204,
    806,
    'Wysoki skok na deskorolce na tle lasu'
  ),
  picture(
    '/home/gallery/gallery11.webp',
    2048,
    1536,
    'Dzieci oglądają pokaz jazdy na deskorolce'
  ),
  picture(
    '/home/gallery/gallery8.webp',
    2000,
    1333,
    'Zawody na skateparku: prowadzący z megafonem na rampie'
  ),
  picture(
    '/home/gallery/gallery14.webp',
    2455,
    3682,
    'Wspólny przejazd na deskorolkach ulicami miasta'
  ),
  picture(
    '/home/gallery/gallery12.webp',
    2048,
    1365,
    'Skok nad przeszkodą podczas zawodów, w tle publiczność'
  )
];

export const cooperationPhoto = picture(
  '/home/gallery/gallery4.webp',
  2048,
  957,
  'Duża grupa uczestników z deskorolkami na skateparku'
);

const STRIP = ['gallery12', 'gallery14', 'gallery1', 'gallery5'];

export const galleryStrip = STRIP.map(name => {
  const photo = galleryPhotos.find(
    candidate => candidate.src === `/home/gallery/${name}.webp`
  );
  if (!photo) {
    throw new Error(`Missing gallery photo ${name}`);
  }
  return photo;
});
