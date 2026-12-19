import { Accordion } from '@/components/ui/accordion';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { questions } from '@/content/faq';

export function FaqSection() {
  return (
    <Section className="flex flex-col gap-5">
      <Title
        title="FAQ"
        titleClassName="text-white md:text-[3.8rem] lg:text-[4.5rem] xl:text-[5rem]"
        decoration="questions"
      />
      <div className="flex flex-col gap-2.5 py-3">
        {questions.map(question => (
          <Accordion
            key={question.title}
            title={question.title}
            text={question.answer}
            tone={question.tone}
          />
        ))}
      </div>
    </Section>
  );
}
