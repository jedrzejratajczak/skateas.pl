import { AccordionItem } from '@/components/ui/accordion';
import { QuestionMarks } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { anchors } from '@/content/anchors';
import { questions } from '@/content/faq';
import type { Tone } from '@/lib/tone';

const TONES: Tone[] = ['yellow', 'mint', 'blue', 'lilac'];

export function FaqSection() {
  return (
    <Section
      id={anchors.faq}
      className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
    >
      <div className="relative flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <QuestionMarks className="w-20 text-brand-lilac/80 lg:w-24" />
        <SectionHeading title="Częste" subtitle="pytania" tone="lilac">
          Nie ma tu odpowiedzi na Twoje pytanie? Napisz do nas, chętnie
          pomożemy.
        </SectionHeading>
      </div>
      <div data-reveal="" className="border-t border-line">
        {questions.map((question, index) => (
          <AccordionItem
            key={question.title}
            title={question.title}
            tone={TONES[index % TONES.length]}
          >
            {question.answer}
          </AccordionItem>
        ))}
      </div>
    </Section>
  );
}
