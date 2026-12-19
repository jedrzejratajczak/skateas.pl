import Image from 'next/image';

import { TripleExclamationMark } from '@/components/ui/marks';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { anchors } from '@/content/anchors';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

function Quote({ className }: { className: string }) {
  return (
    <figure
      className={cn(
        'mx-auto text-center font-poetsen-one text-xs text-white sm:text-base xl:text-xl',
        className
      )}
    >
      <blockquote>
        <p>
          „OGROMNĄ CZĘŚCIĄ SKATEBOARDINGU, ZARÓWNO FIZYCZNIE,
          JAK&nbsp;I&nbsp;KULTUROWO, JEST ODKRYWANIE RZECZY, O&nbsp;KTÓRYCH NIE
          WIEDZIAŁEŚ, ŻE&nbsp;ICH&nbsp;SZUKASZ”
        </p>
      </blockquote>
      <p aria-hidden="true">...</p>
      <figcaption>JACK SABBACK</figcaption>
    </figure>
  );
}

function PersonPill() {
  return (
    <div className="relative lg:mt-16 xl:mt-16">
      <TripleExclamationMark className="-top-6 right-8 md:-top-10 md:right-12" />
      <div className="flex aspect-pill min-h-64 min-w-24 flex-col justify-end gap-2.5 overflow-hidden rounded-full bg-brand-yellow md:w-full md:min-w-48 md:gap-0 lg:min-w-56 xl:min-w-64">
        <p className="text-center font-poetsen-one text-2xl text-brand-blue-ink md:text-4xl">
          Adam
        </p>
        <div className="relative top-3 h-[200px] md:top-4 md:min-h-[77%]">
          <Image
            src="/home/adam.webp"
            alt="Instruktor Adam"
            className="pointer-events-none object-contain"
            fill
            sizes="(min-width: 1280px) 256px, (min-width: 1024px) 224px, (min-width: 768px) 192px, 96px"
          />
        </div>
      </div>
    </div>
  );
}

export function AboutTeacherSection() {
  return (
    <Section className="flex flex-col items-center justify-center gap-5">
      <Title
        id={anchors.instructor}
        title="Kilka słów"
        subtitle="o mnie"
        titleClassName="text-brand-yellow -left-[10px]"
        subtitleClassName="-top-1 left-[70px]"
      />
      <div className="flex items-center gap-4 lg:gap-10">
        <div className="flex flex-col gap-4 font-roboto text-xs text-white sm:text-base xl:text-xl">
          <p>
            Cześć!{' '}
            <span className="text-brand-gold">
              Na deskorolce jeżdżę już od&nbsp;2009&nbsp;roku.{' '}
            </span>
            To,&nbsp;co&nbsp;zaczęło się&nbsp;jako prosta zajawka, stało
            się&nbsp;nieodłączną częścią mojego życia. Deskorolka daje
            mi&nbsp;ogromną radość, a&nbsp;dzięki niej zmieniłem postrzeganie
            świata, poznałem dużo wspaniałych ludzi i&nbsp;odwiedziłem wiele
            ciekawych miejsc.{' '}
            <span className="text-brand-gold">
              A&nbsp;teraz chcę się&nbsp;tym&nbsp;dzielić z&nbsp;innymi!
            </span>
          </p>
          <p>
            Zajęcia prowadzę od 2021 roku. Posiadam{' '}
            <a
              href={site.documents.certificate}
              rel="noopener noreferrer"
              target="_blank"
              className="text-brand-gold"
            >
              certyfikat licencjonowanego instruktora Polish Skate Federation.{' '}
            </a>
          </p>
          <div>
            <p>W mojej ofercie znajdziesz:</p>
            <ul className="relative left-3 mb-4 list-inside list-disc">
              <li>regularne zajęcia we&nbsp;Wrocławiu,</li>
              <li>warsztaty dla&nbsp;szkół i&nbsp;fundacji,</li>
              <li>zajęcia wyjazdowe w&nbsp;różnych miastach.</li>
            </ul>
          </div>
          <Quote className="mt-11 hidden md:block" />
        </div>
        <PersonPill />
      </div>
      <Quote className="max-w-[450px] md:hidden md:max-w-full" />
    </Section>
  );
}
