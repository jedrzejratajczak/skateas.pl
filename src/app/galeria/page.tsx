import { Gallery } from '@/components/gallery/gallery';
import { JsonLd } from '@/components/layout/structured-data';
import { FinalCta } from '@/components/sections/final-cta';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { galleryPhotos } from '@/content/images';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/galeria',
  title: 'Galeria zdjęć z zajęć z deskorolki',
  description:
    'Zdjęcia z zajęć, warsztatów, wyjazdów i zawodów Akademii Skateboardingu. Zobacz, jak dzieci uczą się jazdy na deskorolce.',
  image: 'galeria'
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/galeria', 'Galeria')} />
      <div className="sr-only motion-reduce:not-sr-only">
        <Section className="flex flex-col gap-8 pt-8 pb-8 lg:pt-14">
          <SectionHeading
            level="h1"
            size="hero"
            title="Galeria"
            subtitle="zdjęć"
          >
            Zajęcia, warsztaty, wyjazdy i zawody. Zobacz, jak nasi uczniowie
            uczą się nowych trików i świetnie się przy tym bawią.
          </SectionHeading>
        </Section>
      </div>
      <Gallery photos={galleryPhotos} />
      <FinalCta />
    </>
  );
}
