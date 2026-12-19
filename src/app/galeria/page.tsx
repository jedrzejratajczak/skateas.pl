import { Gallery } from '@/components/gallery/gallery';
import { FinalCta } from '@/components/sections/final-cta';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { galleryPhotos } from '@/content/images';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/galeria',
  title: 'Galeria zdjęć z zajęć | Akademia Skateboardingu',
  description:
    'Zdjęcia z zajęć, warsztatów, wyjazdów i zawodów Akademii Skateboardingu. Zobacz, jak dzieci uczą się jazdy na deskorolce we Wrocławiu.'
});

export default function GalleryPage() {
  return (
    <>
      <Section className="flex flex-col gap-8 pt-8 lg:gap-12 lg:pt-14">
        <SectionHeading
          level="h1"
          size="hero"
          title="Galeria"
          subtitle="zdjęć"
          tone="mint"
          reveal={false}
        >
          Zajęcia, warsztaty, wyjazdy i zawody. Zobacz, jak nasi uczniowie uczą
          się nowych trików i świetnie się przy tym bawią.
        </SectionHeading>
        <Gallery photos={galleryPhotos} />
      </Section>
      <FinalCta />
    </>
  );
}
