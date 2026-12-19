import Image from 'next/image';
import Link from 'next/link';

import { DoubleGreaterThanMark } from '@/components/ui/marks';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { galleryPreview } from '@/content/images';
import { cn } from '@/lib/cn';

export function GalleryTeaser() {
  return (
    <Section className="flex flex-col gap-8 pb-0 text-xs text-white sm:pb-0 sm:text-base lg:pb-0 xl:text-xl">
      <Link
        href="/galeria"
        className="flex items-center justify-center gap-8 md:gap-12"
      >
        <Title
          title="Zobacz"
          subtitle="galerię"
          titleClassName="text-sky-300"
          subtitleClassName="left-8"
        />
        <DoubleGreaterThanMark className="text-[54px] leading-4 sm:leading-6 md:text-[72px] xl:leading-7" />
      </Link>
      <div className="flex h-[240px] justify-between gap-5 overflow-hidden sm:h-[310px] md:h-[360px]">
        {galleryPreview.map((src, index) => (
          <div
            key={src}
            className={cn(
              'relative h-full w-full overflow-hidden rounded-t-full bg-photo',
              index % 2 === 1 && 'top-10',
              index >= 2 && 'hidden lg:block'
            )}
          >
            <Image
              src={src}
              alt=""
              className="pointer-events-none object-cover object-top"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
