import { ContactForm } from '@/components/forms/contact-form';
import {
  MailLink,
  PhoneReveal,
  WhatsAppButton
} from '@/components/ui/contact-actions';
import {
  ChalkArrowDoodle,
  FacebookIcon,
  InstagramIcon
} from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { site, socialLinks } from '@/content/site';

type ContactSectionProps = {
  level?: 'h1' | 'h2';
  title?: string;
  subtitle?: string;
  intro?: string;
  placeholder?: string;
};

export function ContactSection({
  level = 'h2',
  title = 'Napisz',
  subtitle = 'do nas',
  intro = 'Najszybciej odpowiadamy na WhatsApp. Możesz też zadzwonić, napisać maila albo wysłać wiadomość przez formularz.',
  placeholder
}: ContactSectionProps) {
  return (
    <Section
      id={anchors.contact}
      className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
    >
      <div className="flex flex-col gap-6">
        <SectionHeading
          level={level}
          size={level === 'h1' ? 'hero' : 'title'}
          title={title}
          subtitle={subtitle}
        >
          {intro}
        </SectionHeading>
        <ChalkArrowDoodle className="-me-6 mt-2 hidden w-24 self-end text-fg/70 lg:block" />
        <div className="flex flex-col items-start gap-2">
          <WhatsAppButton size="lg" className="mb-2" />
          <PhoneReveal />
          <MailLink />
        </div>
        <ul className="-ms-2.5 flex gap-1">
          {socialLinks.map(link => {
            const Icon =
              link.network === 'facebook' ? FacebookIcon : InstagramIcon;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10 hover:text-brand-yellow"
                >
                  <Icon className="size-6" />
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-small text-fg-subtle">
          Numer konta do przelewu znajdziesz w{' '}
          <a
            href={site.documents.rules}
            target="_blank"
            rel="noreferrer noopener"
            className="text-brand-yellow underline underline-offset-4"
          >
            regulaminie (PDF)
          </a>
          .
        </p>
      </div>
      <div className="rounded-card border-2 border-line bg-surface-soft p-6 shadow-hard sm:p-8">
        <ContactForm placeholder={placeholder} />
      </div>
    </Section>
  );
}
