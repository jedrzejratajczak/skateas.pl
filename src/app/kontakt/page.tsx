import { ContactSection } from '@/components/sections/contact-section';
import { NextSectionLink } from '@/components/ui/next-section-link';
import { PhoneReveal } from '@/components/ui/phone-reveal';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { anchors } from '@/content/anchors';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/kontakt',
  title:
    'Kontakt - Zajęcia z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
  description:
    'Skontaktuj się z Akademią Skateboardingu. Zajęcia z deskorolki dla dzieci we Wrocławiu. Zapytaj o terminy, ceny i dostępność miejsc.',
  keywords:
    'kontakt szkoła deskorolki, zajęcia z deskorolki dla dzieci Wrocław, skateboard instruktor kontakt'
});

export default function ContactPage() {
  return (
    <>
      <Section className="flex flex-col gap-10 text-center font-roboto text-xs text-white sm:text-base xl:text-xl">
        <Title level="h1" title="Kontakt" titleClassName="text-brand-blue" />
        <div>
          <p className="mb-2">
            Numer konta do przelewu znajdziesz w{' '}
            <a
              href={site.documents.rules}
              rel="noopener noreferrer"
              target="_blank"
              className="text-brand-yellow hover:text-brand-yellow-strong"
            >
              regulaminie
            </a>
            .
          </p>
          <p>Chcesz o coś zapytać? Potrzebujesz więcej informacji?</p>
          <p>Napisz do mnie na numer telefonu lub przez WhatsApp.</p>
        </div>
        <PhoneReveal />
        <p>
          Możesz także skontaktować się ze mną za pomocą formularza kontaktowego
        </p>
        <NextSectionLink target={anchors.contact} />
      </Section>
      <ContactSection />
    </>
  );
}
