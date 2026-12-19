import type { ReactNode } from 'react';

import { LessonSignup } from '@/components/forms/lesson-signup';
import { ButtonLink } from '@/components/ui/button';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { ScrollButton } from '@/components/ui/scroll-button';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import type { Tone } from '@/content/tone';
import type { LessonKind } from '@/lib/forms/schemas';

import { Locations } from './locations';
import { SkateBenefits } from './skate-benefits';

export const TERMS_SECTION_ID = 'terminy';

type WhyLessonsProps = {
  titleClassName: string;
  signupTone: Tone;
  pricingTone: Tone;
  children: ReactNode;
};

export function WhyLessons({
  titleClassName,
  signupTone,
  pricingTone,
  children
}: WhyLessonsProps) {
  return (
    <Section className="relative flex flex-col gap-5 md:gap-8">
      <Title
        title="Dlaczego warto"
        titleClassName={titleClassName}
        decoration="questions-left"
      />
      <div className="text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 text-left">
          {children}
          <p>
            Niezależnie od&nbsp;poziomu umiejętności, nasze zajęcia będą
            idealnym wyborem!
          </p>
          <SkateBenefits />
        </div>
      </div>
      <div className="m-auto my-4 flex gap-4">
        <ScrollButton tone={signupTone} target={TERMS_SECTION_ID}>
          Zapisz na zajęcia &gt;&gt;
        </ScrollButton>
        <ButtonLink tone={pricingTone} href="/oferta/cennik">
          Cennik
        </ButtonLink>
      </div>
    </Section>
  );
}

export function LessonLocations({
  subtitle,
  titleClassName
}: {
  subtitle: string;
  titleClassName: string;
}) {
  return (
    <Section className="relative flex flex-col gap-6 md:gap-8 lg:gap-10">
      <Title
        title="Lokalizacje"
        subtitle={subtitle}
        titleClassName={titleClassName}
        subtitleClassName="left-6"
      />
      <p className="text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        Zajęcia są&nbsp;prowadzone w&nbsp;różnych lokalizacjach, które
        znajdziesz poniżej. Informacje o&nbsp;wybranej lokalizacji najbliższych
        zajęć przekażemy telefonicznie z&nbsp;odpowiednim wyprzedzeniem,
        aby&nbsp;zapewnić pełną wygodę i&nbsp;łatwy dojazd.
      </p>
      <Locations />
    </Section>
  );
}

type LessonTermsProps = {
  kind: LessonKind;
  subtitle: string;
  titleClassName: string;
  signupTone: Tone;
  signupLabel: string;
  intro: ReactNode;
  outro?: ReactNode;
};

export function LessonTerms({
  kind,
  subtitle,
  titleClassName,
  signupTone,
  signupLabel,
  intro,
  outro
}: LessonTermsProps) {
  return (
    <Section className="relative flex flex-col gap-6 text-xs text-white sm:text-base md:gap-8 lg:gap-10 xl:text-xl">
      <Title
        id={TERMS_SECTION_ID}
        title="Terminy"
        subtitle={subtitle}
        titleClassName={titleClassName}
        subtitleClassName="left-6"
      />
      <p className="text-center font-roboto">{intro}</p>
      <PhoneReveal />
      <p className="text-center font-roboto">
        lub wypełnij formularz, który znajduje się&nbsp;na&nbsp;dole strony albo
        klikając w&nbsp;poniższy przycisk:
      </p>
      <LessonSignup kind={kind} tone={signupTone} className="m-auto">
        {signupLabel}
      </LessonSignup>
      {outro && <p className="text-center font-roboto">{outro}</p>}
    </Section>
  );
}
