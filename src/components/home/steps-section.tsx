import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { steps } from '@/content/home';

export function StepsSection() {
  return (
    <div data-surface="light" className="bg-brand-mint text-ink">
      <Section id={anchors.steps} className="flex flex-col gap-8 lg:gap-10">
        <SectionHeading
          title="Jak zacząć"
          subtitle="w 3 krokach"
          tone="mint"
          onLight
        />
        <ol
          data-reveal=""
          data-reveal-group=""
          className="grid gap-4 md:grid-cols-3 lg:gap-6"
        >
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 rounded-card border border-ink/15 bg-ink/[0.06] p-6 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="font-display text-[3.75rem] leading-none text-transparent [-webkit-text-stroke:2px_var(--color-ink)]"
              >
                {index + 1}
              </span>
              <h3 className="font-display text-card">{step.title}</h3>
              <p className="text-body text-ink/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3 sm:flex-row">
          <SignupButton variant="ink" arrow>
            Zapisz dziecko
          </SignupButton>
          <WhatsAppButton variant="ink-outline" />
        </div>
      </Section>
    </div>
  );
}
