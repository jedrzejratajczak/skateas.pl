import { ContactSection } from '@/components/sections/contact-section';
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
    <ContactSection
      level="h1"
      title="Kontakt"
      subtitle="napisz do nas"
      intro="Masz pytanie o zajęcia, terminy albo ceny? Najszybciej odpowiadamy na WhatsApp. Możesz też zadzwonić, napisać maila albo wysłać wiadomość przez formularz."
    />
  );
}
