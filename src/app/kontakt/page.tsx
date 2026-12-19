import { JsonLd } from '@/components/layout/structured-data';
import { ContactSection } from '@/components/sections/contact-section';
import { pageMetadata } from '@/lib/metadata';
import { breadcrumbs } from '@/lib/structured-data';

export const metadata = pageMetadata({
  path: '/kontakt',
  title: 'Kontakt i zapisy na zajęcia z deskorolki dla dzieci',
  description:
    'Zapisy i pytania o zajęcia z deskorolki we Wrocławiu i w Rawiczu. Napisz na WhatsApp, zadzwoń albo wyślij wiadomość przez formularz.',
  image: 'home'
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs('/kontakt', 'Kontakt')} />
      <ContactSection
        level="h1"
        title="Kontakt"
        subtitle="napisz do nas"
        intro="Masz pytanie o zajęcia, terminy albo ceny? Najszybciej odpowiadamy na WhatsApp. Możesz też zadzwonić, napisać maila albo wysłać wiadomość przez formularz."
      />
    </>
  );
}
