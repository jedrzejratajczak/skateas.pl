import Image from 'next/image';

import { ContactSection } from '@/components/sections/contact-section';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { galleryPhotos } from '@/content/images';
import { cn } from '@/lib/cn';
import { pageMetadata } from '@/lib/metadata';

const ABOVE_THE_FOLD = 2;

export const metadata = pageMetadata({
  path: '/galeria',
  title: 'Galeria zdjęć z zajęć | Akademia Skateboardingu',
  description:
    'Zdjęcia z zajęć, warsztatów, wyjazdów i zawodów Akademii Skateboardingu. Zobacz, jak dzieci uczą się jazdy na deskorolce we Wrocławiu.'
});

export default function GalleryPage() {
  return (
    <>
      <Section className="m-auto flex max-w-[950px]! flex-col text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        <Title level="h1" title="Galeria" titleClassName="text-brand-mint" />
        <p className="mt-10">
          Zajrzyj do naszej galerii zdjęć, aby zobaczyć niesamowite chwile
          z&nbsp;życia Akademii Skateboardingu! Znajdziesz tu ujęcia z naszych
          zajęć, warsztatów, wyjazdów oraz zawodów.
        </p>
        <p className="mb-10">
          Zobacz, jak nasi uczniowie rozwijają swoje umiejętności, zdobywają
          nowe triki i świetnie się bawią w gronie rówieśników. Każde zdjęcie to
          mała opowieść o pasji, przygodzie i radości z jazdy na deskorolce!
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5">
          {galleryPhotos.map((photo, index) => {
            const spansBoth =
              photo.layout === 'wide' || photo.layout === 'large';
            return (
              <li
                key={photo.src}
                className={cn(
                  'relative bg-photo',
                  photo.layout === 'standard' && 'aspect-[120/90]',
                  photo.layout === 'tall' && 'row-span-2',
                  photo.layout === 'wide' && 'col-span-2 aspect-[260/100]',
                  photo.layout === 'large' &&
                    'col-span-2 row-span-2 aspect-[120/90]'
                )}
              >
                <Image
                  src={photo.src}
                  alt={`Zdjęcie z zajęć akademii ${index + 1}`}
                  className="pointer-events-none object-cover"
                  fill
                  preload={index < ABOVE_THE_FOLD}
                  sizes={
                    spansBoth
                      ? '(min-width: 950px) 870px, 100vw'
                      : '(min-width: 950px) 430px, 50vw'
                  }
                />
              </li>
            );
          })}
        </ul>
      </Section>
      <ContactSection />
    </>
  );
}
