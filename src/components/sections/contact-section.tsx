import { ContactForm } from '@/components/forms/contact-form';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { anchors } from '@/content/anchors';

export function ContactSection() {
  return (
    <Section className="flex flex-col gap-5 overflow-hidden">
      <Title
        id={anchors.contact}
        title="Masz pytania?"
        subtitle="Napisz do mnie!"
        titleClassName="text-brand-lilac -left-2"
        subtitleClassName="left-14"
        decoration="questions-left"
      />
      <ContactForm />
    </Section>
  );
}
