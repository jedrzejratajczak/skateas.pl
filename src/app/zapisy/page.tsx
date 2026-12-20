import { SignupForm } from '@/components/forms/signup-form';
import { JsonLd } from '@/components/layout/structured-data';
import { PhoneReveal, WhatsAppButton } from '@/components/ui/contact-actions';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/zapisy',
  title: 'Zapisy na zajęcia z deskorolki dla dzieci: Wrocław i Rawicz',
  description:
    'Formularz zapisu na zajęcia z deskorolki dla dzieci we Wrocławiu i w Rawiczu. Po zgłoszeniu skontaktujemy się i ustalimy termin oraz skatepark.',
  image: 'home'
});

export default function SignupPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/zapisy', 'Zapisy')} />
      <Section className="grid gap-10 pt-8 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:pt-14">
        <SectionHeading
          level="h1"
          size="hero"
          title="Zapisz dziecko"
          subtitle="na zajęcia"
          className="lg:col-start-1 lg:row-start-1"
        >
          Po zgłoszeniu skontaktujemy się telefonicznie lub mailowo i ustalimy
          termin oraz skatepark: Biskupin, Sołtysowice albo Rawicz.
        </SectionHeading>
        <div className="rounded-card border-2 border-line bg-surface-soft p-5 shadow-hard sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <SignupForm />
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-start-1 lg:row-start-2">
          <p className="font-condensed text-label font-bold tracking-[0.08em] text-fg-subtle uppercase">
            Wolisz napisać od razu?
          </p>
          <WhatsAppButton size="lg" />
          <PhoneReveal />
        </div>
      </Section>
    </>
  );
}
