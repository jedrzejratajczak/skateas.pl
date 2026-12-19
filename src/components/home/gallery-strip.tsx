import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { galleryStrip } from '@/content/images';

export function GalleryStrip() {
  return (
    <Section className="flex flex-col gap-10 lg:gap-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading title="Zobacz" subtitle="nas w akcji" />
        <Button
          href="/galeria"
          variant="secondary"
          arrow
          className="self-start sm:self-auto"
        >
          Cała galeria
        </Button>
      </div>
      <Link
        href="/galeria"
        aria-label="Przejdź do galerii zdjęć"
        className="block"
      >
        <ul
          data-fx="deal-group"
          className="grid grid-cols-2 gap-5 px-1 lg:grid-cols-4 lg:gap-6"
        >
          {galleryStrip.map(photo => (
            <li
              key={photo.src}
              data-fx="deal"
              className="odd:[--rest:-1deg] even:[--rest:1deg] nth-[1]:[--deal-delta:-9deg] nth-[2]:[--deal-delta:10deg] nth-[3]:[--deal-delta:-8deg] nth-[4]:[--deal-delta:9deg] lg:odd:[--rest:-2deg] lg:even:[--rest:2deg]"
            >
              <div className="relative [rotate:var(--rest)] bg-paper-card p-1.5 pb-5 shadow-hard transition-[rotate,translate] duration-[300ms] ease-standard before:absolute before:-top-2 before:left-1/2 before:z-10 before:h-3.5 before:w-12 before:-translate-x-1/2 before:rotate-2 before:bg-fg/35 motion-reduce:transition-none pointer-fine:hover:-translate-y-1.5 pointer-fine:hover:[rotate:0deg]">
                <div className="relative aspect-square overflow-hidden bg-surface-raised">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 260px, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Link>
    </Section>
  );
}
