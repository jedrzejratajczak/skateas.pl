import Image from 'next/image';

import { Carousel } from '@/components/ui/carousel';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { commentPairs } from '@/content/images';

export function CommentsSection() {
  return (
    <Section className="flex flex-col">
      <div className="relative">
        <Title
          id="opinie"
          title="Poznaj opinie"
          subtitle="o akademii"
          titleClassName="text-brand-mint md:-left-16"
          subtitleClassName="-top-1 left-3.5 md:left-10"
          decoration="exclamations"
          decorationClassName="-top-[12px] sm:-top-[20px] left-[calc(50%+120px)]"
        />
      </div>
      <div className="relative mt-9 pb-12">
        <Carousel
          label="Opinie o akademii"
          slides={commentPairs.map(pair => ({
            key: pair[0].src,
            content: (
              <div className="flex h-full flex-col justify-center gap-4 p-2">
                {pair.map(comment => (
                  <Image
                    key={comment.src}
                    src={comment.src}
                    width={comment.width}
                    height={comment.height}
                    alt="Opinia rodzica o zajęciach w akademii"
                    className="pointer-events-none h-auto w-full max-w-full rounded-3xl"
                    sizes="(min-width: 1024px) 33vw, (min-width: 464px) 50vw, 100vw"
                  />
                ))}
              </div>
            )
          }))}
        />
      </div>
    </Section>
  );
}
