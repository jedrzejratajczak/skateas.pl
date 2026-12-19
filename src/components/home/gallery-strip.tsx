import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { galleryStrip } from '@/content/images';

export function GalleryStrip() {
  return (
    <Section className="flex flex-col gap-8 lg:gap-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading title="Zobacz" subtitle="nas w akcji" tone="mint" />
        <Button
          href="/galeria"
          variant="secondary"
          arrow
          className="self-start sm:self-auto"
        >
          Cała galeria
        </Button>
      </div>
      <ul
        data-reveal=""
        data-reveal-group=""
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        {galleryStrip.map(photo => (
          <li
            key={photo.src}
            className="relative aspect-square overflow-hidden rounded-panel bg-surface-raised"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 280px, 50vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
