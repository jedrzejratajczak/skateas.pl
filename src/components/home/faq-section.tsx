import { AccordionItem } from '@/components/ui/accordion';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { questions } from '@/content/faq';

export function FaqSection() {
  return (
    <Section
      id={anchors.faq}
      className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
    >
      <SectionHeading title="Częste" subtitle="pytania" tone="lilac">
        Nie ma tu odpowiedzi na Twoje pytanie? Napisz do nas, chętnie pomożemy.
      </SectionHeading>
      <div data-reveal="" className="border-t border-line">
        {questions.map(question => (
          <AccordionItem key={question.title} title={question.title}>
            {question.answer}
          </AccordionItem>
        ))}
      </div>
    </Section>
  );
}
