import { AccordionItem } from '@/components/ui/accordion';
import { QuestionMarks } from '@/components/ui/icons';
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
      <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <QuestionMarks className="w-14 text-fg lg:w-18" />
        <SectionHeading title="Częste" subtitle="pytania">
          Nie ma tu odpowiedzi na Twoje pytanie? Napisz do nas, chętnie
          pomożemy.
        </SectionHeading>
      </div>
      <div className="border-t-2 border-line">
        {questions.map(question => (
          <AccordionItem key={question.title} title={question.title}>
            {question.answer}
          </AccordionItem>
        ))}
      </div>
    </Section>
  );
}
