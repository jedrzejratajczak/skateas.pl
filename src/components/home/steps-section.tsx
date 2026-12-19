import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { steps } from '@/content/home';

export function StepsSection() {
  return (
    <Section id={anchors.steps} className="flex flex-col gap-8 lg:gap-10">
      <SectionHeading title="Jak zacząć" subtitle="w 3 krokach" tone="mint" />
      <ol
        data-reveal=""
        data-reveal-group=""
        className="grid gap-4 md:grid-cols-3 lg:gap-6"
      >
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-3 rounded-card border border-line bg-surface-soft p-6 lg:p-7"
          >
            <span
              aria-hidden="true"
              className="font-display text-title text-brand-mint"
            >
              {index + 1}
            </span>
            <h3 className="font-display text-card text-fg">{step.title}</h3>
            <p className="text-body text-fg-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-3 sm:flex-row">
        <SignupButton arrow>Zapisz dziecko</SignupButton>
        <WhatsAppButton />
      </div>
    </Section>
  );
}
